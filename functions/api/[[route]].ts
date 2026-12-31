import { handle } from "hono/cloudflare-pages";
import { app } from "../../server/app";

// Pages Functions catch-all mounted exclusively on /api/*
export const onRequest = handle(app);
