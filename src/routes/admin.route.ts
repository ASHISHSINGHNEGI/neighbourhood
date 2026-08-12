import { Router } from "express";
import { supabaseAdmin } from "../db/supabase";


export const adminRouter = Router()

adminRouter.get("/all-posts", async (req, res) => {
  const { data, error: dbError } = await supabaseAdmin
    .from("posts")
    .select("*");

  if (dbError) return res.status(500).json({ error: dbError.message });
  return res.json({ data });
});
