import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import app from "./src/app.js";
dotenv.config();
//Data base connect here
connectDB();

const port = process.env.PORT || 8000;
app.listen(port,()=>{
    console.log(`🚀Server is Running at port ${port}`);
})