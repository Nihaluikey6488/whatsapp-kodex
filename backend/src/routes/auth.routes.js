import express from "express";
import {
  loginController,
  registerController,
  getMeController,
  refreshTokenController,
  logoutController,
} from "../contrrollers/auth.controller.js";
import {
  loginValidate,
  registervalidate,
} from "../validators/auth.validator.js";
import { validateRequest } from "../utils/validation.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
let router = express.Router();
router.post("/register", registervalidate, validateRequest, registerController);
router.post("/login", loginValidate, validateRequest, loginController);
router.get("/me", authMiddleware, getMeController);
router.get("/refresh-token", refreshTokenController);
router.get("/logout", logoutController);
export default router;
