import axios from "axios";
import Post from "../models/Post.js";
import redisClient from "../config/redis.js";

export const getPosts = async (req, res) => {
  try {
    // 1️ Redis check
    const cachedPosts = await redisClient.get("posts");
    if (cachedPosts) {
      return res.json({
        source: "redis",
        data: JSON.parse(cachedPosts),
      });
    }

    // 2️ DB check
    const dbPosts = await Post.find();

    if (dbPosts.length > 0) {
      await redisClient.setEx(
        "posts",
        60,
        JSON.stringify(dbPosts)
      );
      return res.json({
        source: "database",
        data: dbPosts,
      });
    }

    // 3️ External API call
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts"
    );

    // 4️ Save to DB
    await Post.insertMany(response.data);

    // 5️ Save to Redis
    await redisClient.setEx(
      "posts",
      60,
      JSON.stringify(response.data)
    );

    res.json({
      source: "api",
      data: response.data,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
