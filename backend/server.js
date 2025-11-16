import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import trackRoutes from "./routes/trackRoutes.js";
import fs from "fs";
import path from "path";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// ensure uploads folder exists
const udir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(udir)) fs.mkdirSync(udir);

app.use("/api/auth", authRoutes);
app.use("/api/tracks", trackRoutes);

// static serve uploads so frontend can play files
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server listening on", PORT));
