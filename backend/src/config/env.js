import { z } from "zod";
import appConstant from "../constants/app.constant.js";
import logger from "./logger.js";
const envSchema = z.object({
  PORT: z.coerce.number().default(appConstant.PORT),
  MONGO_URI: z.string().default(appConstant.MONGO_URI),
  NODE_ENV: z.enum(["development", "production"]).default(appConstant.NODE_ENV),

  CORS_ORIGIN: z.string().default(appConstant.CORS_ORIGIN),
  //   WINDOWS_RATE_LIMIT:z.string().default(appConstant.WINDOWS_RATE_LIMIT),
  //   RATE_LIMIT:z.string().default(appConstant.RATE_LIMIT),
  JWT_ACCESS_SECRET: z.string().default(appConstant.JWT_ACCESS_SECRET),
  JWT_REFRESH_SECRET: z.string().default(appConstant.JWT_REFRESH_SECRET),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.log(parsed.error.format());
  logger.error("Check your env's");
  process.exit(1);
}

export default parsed.data;
