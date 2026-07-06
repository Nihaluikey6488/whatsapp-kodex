import {
  getMeService,
  loginService,
  logoutService,
  refreshTokenService,
  registerService,
} from "../services/auth.sevices.js";
import asyncHandler from "../utils/asyncHandler.js";
import env from "../config/env.js";
export const registerController = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } = await registerService(req.body);
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.status(201).json({
    message: "User registered successfully",
    data: {
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
      accessToken,
    },
  });
});

export const loginController = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } = await loginService(req.body);
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  return res.status(200).json({
    message: "User logged in successfully",
    data: {
      user: {
        id: user._id,
        email: user.email,
        password: user.password,
      },
      accessToken,
    },
  });
});

export const getMeController = asyncHandler(async (req, res) => {
  const user = await getMeService(req.userId);
  return res.status(200).json({
    data: {
      message: "User data retrieved successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    },
  });
});

export const refreshTokenController = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  console.log(refreshToken)
  const { newRefreshToken, newAccessToken } =
    await refreshTokenService(refreshToken);

  res.cookie("refreshToken", newRefreshToken, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: true,
    magAge: 7 * 24 * 60 * 60 * 1000,
  });
  return res.status(200).json({
    message: "Refresh token generated successfully",
    data: {
      accessToken: newAccessToken,
    },
  });
});

export const logoutController = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  await logoutService(refreshToken);
  res.clearCookie("refreshToken");
  return res.status(200).json({
    message: "User logged out successfully",
  });
});
