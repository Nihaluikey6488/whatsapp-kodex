import createApp from "./src/app.js";
import logger from "./src/config/logger.js";
import env from './src/config/env.js'
import connectDB from "./src/config/database.js";
const app=createApp()
function startServer(){
  try {
    connectDB().then(()=>{
        app.listen(env.PORT,()=>{
            logger.info({port:env.PORT},`server started on port ${env.PORT}`)
        })
    })
  } catch (err) {
    logger.error({error:err},"Error while starting server")
  }
    
}
startServer()