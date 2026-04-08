import Elysia from "elysia";
import { supabaseAdmin } from "../lib/supabase";

export const authMiddleware = new Elysia().derive(
  async ({ headers, error }) => {
    console.log("authorizer is called with body");
    console.log("headers: ", headers);
    console.log("error : ", error);
    const auth = headers["authorization"];
    console.log("token key: ", auth);

    if (!auth?.startsWith("Bearer ")) {
      return error(401, { error: "Missing or Invalid token" });
    }

    const token = auth.split(" ")[1];
    const {
      data: { user },
      error: authError,
    } = await supabaseAdmin.auth.getUser(token);

    if (authError || !user) {
      return error(401, { error: "Unauthorized" });
    }
    return { user, token };
  },
);
