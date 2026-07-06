import dotenv from "dotenv"
dotenv.config()
import morgan from 'morgan'
import express from 'express'
import env from './config/env.js'
import { securityMiddleware } from "./middlewares/security.middleware.js"
import indexRouter from "./routes/index.routes.js"
function createApp(){
  const app = express();

  
  
  if(env.NODE_ENV==="development"){
    app.use(morgan('dev'))
  }
  securityMiddleware(app)
 app.use('/api',indexRouter) 
  return app;
}

export default createApp