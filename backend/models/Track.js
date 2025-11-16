import mongoose from "mongoose";

const trackSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  originalFile: String,
  generatedFile: String,
  status: { type: String, default: "pending" }, // pending / done / failed
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Track", trackSchema);
