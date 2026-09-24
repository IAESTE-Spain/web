# Contributing

Thanks for helping with the IAESTE Spain website. This page covers how changes get from your machine into `main`.

## Workflow

1. Branch from `main`. Name the branch after the change, e.g. `feat/lead-form` or `fix/cms-media-upload`.
2. Make the change, with tests where the logic warrants them.
3. Run the checks below locally.
4. Open a pull request against `main`. Describe what changed and why, and link the issue if there is one.
5. CI must be green and one maintainer must approve before merging. We squash-merge pull requests, so the PR title becomes the commit message and must follow the format below.

Keep pull requests small and focused. A refactor and a feature are two pull requests.

## Commit messages

We use [Conventional Commits](https://www.conventionalcommits.org/). The format is `type(scope): summary`, with the summary in the imperative and lower case.

| Type       | Use for                                             |
| ---------- | --------------------------------------------------- |
| `feat`     | A new capability for users or editors.              |
| `fix`      | A bug fix.                                          |
| `docs`     | Documentation only.                                 |
| `refactor` | A code change that neither fixes nor adds anything. |
| `test`     | Adding or fixing tests.                             |
| `build`    | Dependencies, tooling and build configuration.      |
| `ci`       | GitHub Actions.                                     |
| `chore`    | Anything else that does not touch shipped code.     |

The scope is the workspace without its prefix: `web`, `cms`, `api`, `db`, `ui`, `env`, `validators`, `api-client`, `tooling`.

```text
feat(api): store leads and send the opt-in email
fix(web): keep the locale when switching pages
build(tooling): enable import sorting in prettier
```

## Checks

CI runs these on every pull request. Run them before you push:

```sh
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

- Lint errors fail CI. Warnings are shown but do not block a merge. A file over 450 lines gets a warning, which is a prompt to split it. Over 900 lines is an error.
- Pull requests only check the workspaces the change can affect. Pushes to `main` check everything.
- Payload's `payload-types.ts` and `importMap.js` are generated. If you change the Payload config, run `pnpm --filter @iaeste/cms generate:types` and `pnpm --filter @iaeste/cms generate:importmap` and commit the result. CI fails if they are stale.

## Editor setup

ESLint configs are written in TypeScript and loaded with Node's native type stripping. Editor integrations need the same flag the lint scripts pass. In VS Code, set `"eslint.options": { "flags": ["unstable_native_nodejs_ts_config"] }` and `"eslint.workingDirectories": [{ "pattern": "apps/*/" }, { "pattern": "packages/*/" }, { "pattern": "tooling/*/" }]`.

## Environment variables

All configuration goes through `packages/env`. To add a variable, add it to the right schema in `packages/env/src`, document it in `.env.example`, and list it in `globalEnv` in `turbo.json`. Reading `process.env` anywhere else is a lint error.

## Dependencies

Each workspace declares what it imports. Versions shared by more than one workspace live in the `catalog:` section of `pnpm-workspace.yaml`. All Payload packages must stay on the same exact version.
