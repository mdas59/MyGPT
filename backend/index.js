import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import aiChatRoutes from "./routes/api.js";

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());

app.use("/api", aiChatRoutes);

const connectToDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Connected with DB");
  } catch (error) {
    console.log("Failed to connect with DB", error);
  }
};

app.listen(PORT, () => {
  console.log(`server running on ${process.env.PORT}`);
  connectToDB();
});
