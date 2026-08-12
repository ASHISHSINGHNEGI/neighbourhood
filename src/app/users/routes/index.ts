import { Router } from "express";
import { userController } from "../controllers/user.controller";
import { authenticate } from "../../../middleware/auth";

export const userRoute = Router();

userRoute.get("/search", authenticate, userController.searchUsers);
userRoute.get("/:id", authenticate, userController.getUser);
userRoute.post("/", authenticate, userController.createUser);
userRoute.put("/:id", authenticate, userController.updateUser);
userRoute.delete("/:id", authenticate, userController.deleteUser);
userRoute.get("/", authenticate, userController.getAllUsers)