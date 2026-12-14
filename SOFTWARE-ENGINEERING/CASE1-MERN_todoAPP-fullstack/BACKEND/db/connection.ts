import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const dbHost = process.env.DB_HOST;
const dbName = process.env.DB_NAME;
const dbPort = process.env.DB_PORT;

export const db = mongoose.connect(('mongodb://${dbHost}:${dbPort}/${dbName}'))
.then((res) => {
    if(res){
        console.log("Ready to connect to db");
    }
}).catch((err) => {
    console.log(err);
})