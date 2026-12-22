import express from "express";
import * as userController from "../controllers/user_controller.js";

const router = express.Router();

// Auth routes
router.post("/register", userController.register);
router.post("/login", userController.login);

// Existing CRUD routes
router.get("/", userController.getAllUsers);
router.get("/:id", userController.getUserById);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);

export default router;
