import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { postsRoutes } from "./routes/posts";
import { adminRoutes } from "./routes/admin";
import { authRoutes } from "./routes/auth";

const app = new Elysia()
  .use(cors())
  .get("/health", () => ({ status: "ok" }))
  .use(postsRoutes)
  .use(adminRoutes)
  .use(authRoutes)
  .listen(process.env.PORT ?? 3000);

console.log(`Server running at http://localhost:${app.server?.port}`);
