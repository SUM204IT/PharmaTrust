const mongoose = require("mongoose");

const scanLogSchema = new mongoose.Schema({
  batchId: { type: mongoose.Schema.Types.ObjectId, ref: "Batch", required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  role: { type: String, enum: ["distributor", "pharmacy", "patient"], required: true },
  scanCount: { type: Number, default: 1 },
  lastScanAt: { type: Date, default: Date.now },
  location: {
    lat: { type: Number },
    lng: { type: Number }
  }
}, { timestamps: true });

module.exports = mongoose.model("ScanLog", scanLogSchema);