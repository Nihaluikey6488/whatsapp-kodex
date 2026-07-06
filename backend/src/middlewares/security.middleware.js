import env from "../config/env.js";
import hpp from "hpp";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import express from 'express'
import compression from 'compression';
// import ratelimit from 'expres-rate-limit'
export const securityMiddleware = (app) => {
  app.use(cookieParser());
  app.use(
    cors({
      origin: env.CORS_ORIGIN,
      credentials: true,
    }),
  );
//   app.use(ratelimit({
//     windowMs:,
//     limit:,
//     message:"Too many requests try after few minutes"

//   }))
  app.use(helmet());
  app.use(hpp());
  app.use(express.json({limit:"10mb"}));
  app.use(compression())

};
