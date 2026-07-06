import {
  createUser,
  getByUserId,
  getUserByEmailIdOrUsername,
} from "../dao/user.dao.js";
import sessionModel from "../models/session.model.js";

import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/auth.util.js";
import {
  createSession,
  deleteSessionByUserId,
  getSessionByUserId,
  updateSessionByUserId,
} from "../dao/sesssion.dao.js";

export const registerService = async ({ username, email, password }) => {
  const isUserExists = await getUserByEmailIdOrUsername({ email, username });
  if (isUserExists) {
    throw new Error("User already exists");
  }
  const user = await createUser({ username, email, password });

  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  await createSession({ userId: user._id, refreshToken });

  return { user, accessToken, refreshToken };
};

export const loginService = async ({ email, password }) => {
  const user = await getUserByEmailIdOrUsername({ email });
  if (!user) {
    throw new Error("Invalid email or username");
  }

  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new Error("invalid password");
  }
  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);
  await updateSessionByUserId(user._id, { refreshToken });

  return {
    user,
    accessToken,
    refreshToken,
  };
};

export const getMeService = async (userId) => {
  const user = await getByUserId(userId);
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};

export const refreshTokenService = async (refreshToken) => {
  if (!refreshToken) {
    throw new Error("Refresh Token not found");
  }
  const decode = await verifyRefreshToken(refreshToken);
  console.log("decode",decode)
  const session = await getSessionByUserId(decode.id);
  if (!session) {
    throw new Error("Session not found");
  }
  const isRefreshTokenValid = session.compareRefreshToken(refreshToken);
  if (!isRefreshTokenValid) {
    throw new Errro("Invalid refresh token");
  }
  const newAccessToken = generateAccessToken(decode.userId);
  const newRefreshToken = generateRefreshToken(decode.userId);
  return {
    newRefreshToken,
    newAccessToken,
  };
};

export const logoutService = async (refreshToken) => {
  console.log("refreshToken",refreshToken)
  if (!refreshToken) {
    throw new Error("Refresh Token not found");
  }
  const decode = await verifyRefreshToken(refreshToken);
    console.log("decode",decode)
  await deleteSessionByUserId(decode.id);
};
