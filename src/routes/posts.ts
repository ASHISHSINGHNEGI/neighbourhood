import Elysia from "elysia";
import { authMiddleware } from "../middleware/auth";
import { supabaseForUser } from "../lib/supabase";

export const postsRoutes = new Elysia({ prefix: "/posts" })
  .use(authMiddleware)
  .get("/", async ({ token, error }) => {
    const client = supabaseForUser(token);
    const { data, error: dbError } = await client
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (dbError) return error(500, { error: dbError.message });
    return { data };
  })
  .post("/", async ({ token, body, error }) => {
    const client = supabaseForUser(token);
    const { data, error: dbError } = await client
      .from("posts")
      .insert(body as any)
      .select()
      .single();

    if (dbError) return error(500, { error: dbError.message });
    return { data };
  })
  .delete("/:id", async ({ token, params, error }) => {
    const client = supabaseForUser(token);
    const { error: dbError } = await client
      .from("posts")
      .delete()
      .eq("id", params.id);

    if (dbError) return error(500, { error: dbError.message });
    return { success: true };
  });
