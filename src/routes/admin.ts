import Elysia from "elysia";
import { authMiddleware } from "../middleware/auth";
import { supabaseAdmin } from "../lib/supabase";

export const adminRoutes = new Elysia({ prefix: "/admin" })
  .use(authMiddleware)
  .get("/all-posts", async ({ error }) => {
    const { data, error: dbError } = await supabaseAdmin
      .from("posts")
      .select("*");

    if (dbError) return error(500, { error: dbError.message });
    return { data };
  });
