
import mongoose from 'mongoose'
import env from './env.js'
import logger from "./logger.js"

const connectDB=async()=>{
    try {
        await mongoose.connect(env.MONGO_URI)
        logger.info("Connected to database")
        
    } catch (error) {
        logger.error(error.message);
        
    }

}
export default connectDB