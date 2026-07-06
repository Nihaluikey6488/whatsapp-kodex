import { verifyAccessToken, verifyRefreshToken } from "../utils/auth.util.js";

export const authMiddleware = async (req, res, next) => {
  const refreshToken = req.cookies.refreshToken;
  

  if (!refreshToken) {
    return res.status(403).json({ message: "Refresh token is missing" });
  }
  try {
    let decode = await verifyRefreshToken(refreshToken);

    req.userId = decode.id;

    next();
  } catch (err) {
    return res.status(401).json("Invalid refreshToken");
  }
};
