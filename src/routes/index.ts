import { Router } from "express";
import { userRoute } from "../app/users/routes";
import { relationshipRoute } from "../app/relationships/routes";
import { authRoute } from "../app/auth/routes";

export const route = Router()
route.use("/auth", authRoute)
route.use("/users", userRoute)
route.use("/relationships", relationshipRoute)