import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import authRoute from "./routes/auth.route.js";
import sweetRoute from "./routes/sweet.route.js";
import connectDB from "./db/connectDB.js";
import cors from "cors";
import path from "path";

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;
// Middleware

app.use(
  cors({
    origin: "https://sweet-shop-frontend.onrender.com",
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoute);
app.use("/api/sweets", sweetRoute);
// MongoDB connection

app.listen(PORT, () => {
  console.log(`🚀 Sweet Shop Backend Running on port ${PORT}`);
  connectDB();
});

// Export app for testing

