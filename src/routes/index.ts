import { Router } from "express";
import { userRoute } from "../app/users/routes";

export const route = Router()
route.use("/users", userRoute)