import mongoose from "mongoose";
import config from "./config.js"; //to export uri from config


async function connectDB(){

    await mongoose.connect(config.MONGO_URI)
    console.log("Connected to Database")
}
export default connectDB;