import express from "express";
import multer from "multer";
import auth from "../middleware/authMiddleware.js";
import { uploadTrack, myTracks, generateExtended } from "../controllers/trackController.js";
import path from "path";

// multer config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + "_" + file.originalname.replace(/\s+/g, "_");
    cb(null, unique);
  }
});
const upload = multer({ storage });

const router = express.Router();
router.post("/upload", auth, upload.single("mp3"), uploadTrack);
router.get("/mytracks", auth, myTracks);
router.post("/generate", auth, generateExtended);

export default router;
