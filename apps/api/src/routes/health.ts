import { Hono } from "hono";

/** Liveness probe for the container healthcheck and the reverse proxy. */
export const healthRoutes = new Hono().get("/", (c) =>
  c.json({ status: "ok" as const }, 200),
);
