import Elysia, { status, t } from "elysia";
import { supabaseAdmin } from "../lib/supabase";

export const authRoutes = new Elysia({ prefix: "/auth" })

  // ─── Sign Up ───────────────────────────────────────────────
  .post(
    "/signup",
    async ({ body, status }) => {
      try {
        const { email, password, name } = body;
        console.log("email", email, password, name);
        const { data, error: signUpError } =
          await supabaseAdmin.auth.admin.createUser({
            email,
            password,
            email_confirm: true, // auto-confirms email — remove in prod if you want verification
            user_metadata: { name },
          });

        if (signUpError) {
          // surface Supabase-specific errors cleanly
          if (signUpError.message.includes("already registered")) {
            return status(409, { error: "Email already in use" });
          }
          return status(400, { error: signUpError.message });
        }

        // Sign in immediately after signup to get the token
        const { data: sessionData, error: signInError } =
          await supabaseAdmin.auth.signInWithPassword({ email, password });

        if (signInError || !sessionData.session) {
          return status(500, { error: "User created but could not sign in" });
        }

        return {
          statusCode: 200,
          data: {
            user: {
              id: sessionData.user.id,
              email: sessionData.user.email,
              name: sessionData.user.user_metadata?.name,
            },
            token: {
              access_token: sessionData.session.access_token,
              refresh_token: sessionData.session.refresh_token,
              expires_in: sessionData.session.expires_in, // seconds until expiry (3600 = 1hr)
            },
          },
        };
      } catch (err) {
        console.log(err);
        return status(500, {
          error: "Internal server error",
        });
      }
    },
    {
      body: t.Object({
        email: t.String({ format: "email" }),
        password: t.String({ minLength: 8 }),
        name: t.Optional(t.String()),
      }),
    },
  )

  // ─── Sign In ───────────────────────────────────────────────
  .post(
    "/signin",
    async ({ body, status }) => {
      try {
        const { email, password } = body;

        const { data, error: signInError } =
          await supabaseAdmin.auth.signInWithPassword({ email, password });

        if (signInError || !data.session) {
          return status(401, { error: "Invalid email or password" });
        }

        return {
          statusCode: 200,
          data: {
            user: {
              id: data.user.id,
              email: data.user.email,
              name: data.user.user_metadata?.name,
            },
            token: {
              access_token: data.session.access_token,
              refresh_token: data.session.refresh_token,
              expires_in: data.session.expires_in,
            },
          },
        };
      } catch (err) {
        console.log(err);
        return status(500, {
          error: "Internal server error",
        });
      }
    },
    {
      body: t.Object({
        email: t.String({ format: "email" }),
        password: t.String({ minLength: 1 }),
      }),
    },
  )

  // ─── Refresh Token ─────────────────────────────────────────
  .post(
    "/refresh",
    async ({ body, status }) => {
      try {
        const { refresh_token } = body;
        console.log("🔄 Attempting to refresh session...");

        const { data, error: refreshError } =
          await supabaseAdmin.auth.refreshSession({ refresh_token });

        if (refreshError || !data.session) {
          console.error("❌ Refresh token error:", refreshError?.message || "No session data");
          return status(401, { error: "Invalid or expired refresh token" });
        }

        console.log("✅ Session refreshed successfully for user:", data.user?.id);

        return {
          statusCode: 200,
          data: {
            token: {
              access_token: data.session.access_token,
              refresh_token: data.session.refresh_token,
              expires_in: data.session.expires_in,
            },
          },
        };
      } catch (err) {
        console.error("🔥 Internal server error during refresh:", err);
        return status(500, { error: "Internal server error" });
      }
    },
    {
      body: t.Object({
        refresh_token: t.String(),
      }),
    },
  )

  // ─── Sign Out ──────────────────────────────────────────────
  .post("/signout", async ({ headers, status }) => {
    try {
      
   
    const auth = headers["authorization"];
    const token = auth?.split(" ")[1];

    if (!token) return status(401, { error: "No token provided" });

    await supabaseAdmin.auth.admin.signOut(token);

      return { statusCode: 200, data: { message: "Signed out successfully" } };
    } catch (err) {
      console.log(err);
      return status(500, { error: "Internal server error" });
    }
  });
