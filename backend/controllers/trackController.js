// backend/controllers/trackController.js
import Track from "../models/Track.js";
import fs from "fs";
import axios from "axios";
import FormData from "form-data";
import path from "path";

const uploadsDir = path.join(process.cwd(), "uploads");

export const uploadTrack = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const originalFile = req.file.filename;
    const track = await Track.create({
      userId: req.userId,
      originalFile,
      generatedFile: "",
      status: "uploaded"
    });

    // Build full URL to static upload
    const audioURL = `${req.protocol}://${req.get("host")}/uploads/${originalFile}`;

    res.json({ message: "Uploaded", track, audioURL });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const myTracks = async (req, res) => {
  try {
    const tracks = await Track.find({ userId: req.userId }).sort({ createdAt: -1 });
    // add URLs
    const withUrls = tracks.map((t) => ({
      _id: t._id,
      originalFile: t.originalFile,
      generatedFile: t.generatedFile,
      status: t.status,
      createdAt: t.createdAt,
      originalURL: t.originalFile ? `${req.protocol}://${req.get("host")}/uploads/${t.originalFile}` : null,
      generatedURL: t.generatedFile ? `${req.protocol}://${req.get("host")}/uploads/${t.generatedFile}` : null
    }));
    res.json(withUrls);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const generateExtended = async (req, res) => {
  try {
    const { trackId } = req.body;
    const track = await Track.findById(trackId);
    if (!track) return res.status(404).json({ message: "Track not found" });

    track.status = "processing";
    await track.save();

    // send file to python AI server
    const inputPath = path.join("uploads", track.originalFile);
    const form = new FormData();
    form.append("file", fs.createReadStream(inputPath));

    const aiUrl = process.env.AI_SERVER_URL || "http://localhost:5001/api/run-model";

    const response = await axios.post(aiUrl, form, {
      headers: {
        ...form.getHeaders()
      },
      responseType: "arraybuffer",
      maxBodyLength: Infinity
    });

    // save returned mp3
    const generatedName = `generated_${Date.now()}.mp3`;
    const outPath = path.join("uploads", generatedName);
    fs.writeFileSync(outPath, Buffer.from(response.data));

    track.generatedFile = generatedName;
    track.status = "done";
    await track.save();

    const generatedURL = `${req.protocol}://${req.get("host")}/uploads/${generatedName}`;

    res.json({ message: "Generated", track, generatedURL });
  } catch (err) {
    console.error(err);
    if (req.body?.trackId) {
      const track = await Track.findById(req.body.trackId);
      if (track) {
        track.status = "failed";
        await track.save();
      }
    }
    res.status(500).json({ message: err.message });
  }
};
