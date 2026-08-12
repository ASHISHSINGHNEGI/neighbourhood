import { Router } from "express";
import { userController } from "../controllers/user.controller";

export const userRoute = Router();

userRoute.get("/:id", userController.getUser);
userRoute.post("/", userController.createUser);
userRoute.put("/:id", userController.updateUser);
userRoute.delete("/:id", userController.deleteUser);