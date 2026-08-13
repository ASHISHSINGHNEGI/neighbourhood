import { Router } from "express";
import { userController } from "../controllers/user.controller";
import { authenticate } from "../../../middleware/auth";
import { validate } from "../../../middleware/validate";
import { createUserSchema, updateUserSchema } from "../validators/user.validator";

export const userRoute = Router();

userRoute.get("/search", authenticate, userController.searchUsers);
userRoute.get("/:id", authenticate, userController.getUser);
userRoute.post("/", authenticate, validate(createUserSchema), userController.createUser);
userRoute.patch("/:id", authenticate, validate(updateUserSchema), userController.updateUser);
userRoute.delete("/:id", authenticate, userController.deleteUser);
userRoute.get("/", authenticate, userController.getAllUsers)