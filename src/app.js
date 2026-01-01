import express from "express";
import routes from "./routes/post.routes.js";
import cors from "cors";
const app= express();

//Middlewares
app.use(cors());
app.use(express.json());

app.use("/api",routes);

export default app;