import sessionModel from "../models/session.model.js";

export const createSession = async ({ userId, refreshToken }) => {
  let session = await sessionModel.create({ userId, refreshToken });
  return session;
};

export const getSessionByUserId = async (userId) => {
  const session = await sessionModel.findOne({
    userId,
  });
  return session;
};

export const updateSessionByUserId = async ({ userId, refreshToken }) => {
  const session = await sessionModel.findOneAndUpdate(
    { userId },
    { refreshToken },
    { new: true },
  );
  return session;
};

export const deleteSessionByUserId = async (userId) => {
  const session = await sessionModel.findByIdAndDelete(userId);
  return session;
};
