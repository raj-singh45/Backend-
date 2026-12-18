import ENV from "./env.js";
import mongoose from "mongoose";

export async function connectDB(){
    try{
        await mongoose.connect(ENV.MONGO_URL) ; 

    }
    catch(err){
        console.log('failed to connect mongoDB',err) ; 
        console.log("shutting down server") ;
        process.exit(1) ; 
    }
}