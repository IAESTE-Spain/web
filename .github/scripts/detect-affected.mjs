#!/usr/bin/env node
// Works out which of the three deployable images (api, cms, web) a change
// actually affects, using turbo's own dependency graph plus two checks
// turbo cannot make on its own (see below).
//
// deploy.yml uses this with no BASE_SHA, so the baseline is the last commit
// this workflow deployed successfully, recorded as the `deployed` git tag
// (moved forward by the mark-deployed job once every affected app finishes
// healthy). That is the only baseline that answers the right question for a
// deploy: "what changed since production last updated" is not the same as
// "what changed in the latest push" once two pushes land close together or
// a run fails partway through.
//
// A GitHub API scan of previous successful runs would answer the same
// question, but needs `actions: read` and a paginated search across runs
// and their per-job conclusions; a tag is one ref this repository already
// has full history for, and moving it is one `git push` a job already
// holding `contents: write` can do inline.
//
// ci.yml reuses this same script for pull requests, with an explicit
// BASE_SHA (the PR's base branch tip) instead — a pull request validates a
// diff against a branch, not against whatever happens to be in production.
//
// Turbo's own dependency graph answers "which packages does this range of
// commits affect", including every package that imports a changed one — a
// change to packages/validators correctly marks both apps/web and
// apps/api, and a change confined to apps/cms/src marks only cms. Three
// things sit outside that graph and are checked separately:
//
//   - a Dockerfile is not a build input to any turbo task, so editing
//     apps/web/Dockerfile does not make turbo consider apps/web affected,
//     even though the image plainly needs rebuilding;
//   - docker/healthcheck.mjs is copied into every image and read by no
//     turbo task, so it marks all three apps;
//   - pnpm-lock.yaml can change without the package.json that caused it
//     (a transitive dependency re-resolving within its existing range),
//     which turbo's graph has no way to see at all.
//
// Fails open: anything unexpected here marks every app affected rather
// than silently skipping one. Shipping an unnecessary rebuild costs a few
// CI minutes; skipping a real change ships a stale image.
import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";

const APPS = ["api", "cms", "web"];
const PACKAGE_TO_APP = {
  "@iaeste/api": "api",
  "@iaeste/cms": "cms",
  "@iaeste/web": "web",
};
const DEPLOYED_TAG = "deployed";

function git(...args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

function tryGit(...args) {
  try {
    // Suppress stderr: a missing ref here is an expected outcome (the first
    // deploy, or no `deployed` tag in a PR's shallow-ish clone), not a
    // script failure worth logging as one.
    return execFileSync("git", args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return null;
  }
}

function resolveBase() {
  const explicit = process.env.BASE_SHA?.trim();
  if (explicit) {
    const sha = tryGit("rev-parse", "--verify", `${explicit}^{commit}`);
    if (sha) {
      return { ref: sha, reason: `explicit base (${sha.slice(0, 12)})` };
    }
  }

  const sha = tryGit("rev-parse", `refs/tags/${DEPLOYED_TAG}^{commit}`);
  if (!sha) {
    return { ref: null, reason: `no \`${DEPLOYED_TAG}\` tag yet` };
  }
  return { ref: sha, reason: `\`${DEPLOYED_TAG}\` tag (${sha.slice(0, 12)})` };
}

function changedFiles(base) {
  return git("diff", "--name-only", `${base}..HEAD`)
    .split("\n")
    .filter(Boolean);
}

// Matches the `turbo` version pinned in every Dockerfile's pruner stage and
// in pnpm-workspace.yaml's catalog, so the affected computation never
// drifts from what actually prunes and builds the images.
const TURBO_VERSION = "2.11.3";

function affectedByTurbo(base) {
  const out = execFileSync(
    "npx",
    ["--yes", `turbo@${TURBO_VERSION}`, "ls", "--affected", "--output=json"],
    {
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
      env: { ...process.env, TURBO_SCM_BASE: base },
    },
  );
  const parsed = JSON.parse(out);
  return (parsed.packages?.items ?? []).map((item) => item.name);
}

function report({ affected, reasons, base }) {
  const lines = [
    "## Affected images",
    "",
    `**Base:** ${base ?? "none (treating everything as affected)"}`,
    "",
    "**Reasons:**",
    ...reasons.map((reason) => `- ${reason}`),
    "",
    "| App | Affected |",
    "| --- | --- |",
    ...APPS.map((app) => `| ${app} | ${affected.has(app) ? "yes" : "no"} |`),
  ];

  const body = lines.join("\n");
  console.log(body);

  if (process.env.GITHUB_STEP_SUMMARY) {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${body}\n`);
  }
  if (process.env.GITHUB_OUTPUT) {
    const outputs = APPS.map((app) => `${app}=${affected.has(app)}`).join("\n");
    appendFileSync(process.env.GITHUB_OUTPUT, `${outputs}\n`);
  }
}

function main() {
  const { ref: base, reason: baseReason } = resolveBase();
  const reasons = [baseReason];

  if (!base) {
    report({ affected: new Set(APPS), reasons, base: null });
    return;
  }

  const affected = new Set();
  let files;
  try {
    files = changedFiles(base);
  } catch (error) {
    reasons.push(
      `could not diff against the base (${error.message.split("\n")[0]})`,
    );
    report({ affected: new Set(APPS), reasons, base });
    return;
  }

  // A Dockerfile is not a turbo build input; a change to it has to mark its
  // own app directly.
  for (const app of APPS) {
    if (files.includes(`apps/${app}/Dockerfile`)) {
      affected.add(app);
      reasons.push(`apps/${app}/Dockerfile changed`);
    }
  }

  // The build context every image shares. A change here can alter what
  // ends up in every layer, so it is treated the same as a lockfile change.
  if (files.includes(".dockerignore")) {
    reasons.push(".dockerignore changed (every image's build context)");
    APPS.forEach((app) => affected.add(app));
  }

  // Every Dockerfile copies this into its image, and no turbo task reads it.
  if (files.includes("docker/healthcheck.mjs")) {
    reasons.push("docker/healthcheck.mjs changed (copied into every image)");
    APPS.forEach((app) => affected.add(app));
  }

  // See the module comment: a lockfile-only change is invisible to turbo's
  // graph.
  if (files.includes("pnpm-lock.yaml")) {
    reasons.push("pnpm-lock.yaml changed (not visible to turbo's graph)");
    APPS.forEach((app) => affected.add(app));
  }

  if (affected.size < APPS.length) {
    let packages;
    try {
      packages = affectedByTurbo(base);
    } catch (error) {
      reasons.push(
        `turbo could not resolve the affected set (${error.message.split("\n")[0]})`,
      );
      report({ affected: new Set(APPS), reasons, base });
      return;
    }
    reasons.push(`turbo dependency graph: ${packages.join(", ") || "(none)"}`);
    for (const pkg of packages) {
      const app = PACKAGE_TO_APP[pkg];
      if (app) affected.add(app);
    }
  }

  report({ affected, reasons, base });
}

main();
