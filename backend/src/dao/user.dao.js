import userModel from "../models/auth.model.js";
export const createUser = async ({ username, email, password }) => {
  let user = await userModel.create({ username, email, password });
  return user;
};

export const getUserByEmailIdOrUsername = async ({ email, username }) => {
  let user = await userModel.findOne({
    $or: [{ email }, { username }],
  });
  return user;
};

export const getByUserId = async (userId) => {
  const user = await userModel.findById(userId);
  return user;
};
