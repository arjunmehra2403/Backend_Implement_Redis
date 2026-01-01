import { createClient } from "redis";
const redisClient=createClient({
     url: "redis://localhost:6379",
})
redisClient.on("connect",()=>{
    console.log("🍒Redis connected Successfully");
})
redisClient.on("error",(error)=>{
    console.log("Redis Conncted Failed",error);
})

await redisClient.connect();

export default redisClient;