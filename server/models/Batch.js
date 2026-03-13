// const mongoose = require("mongoose");

// const batchSchema = new mongoose.Schema({
//   manufacturerId: { type: mongoose.Schema.Types.ObjectId, ref: "Manufacturer", required: true },
//   batchNumber: { type: String, required: true, unique: true },
//   cartonCount: { type: Number, required: true },
//   boxCount: { type: Number, required: true },
//   stripCount: { type: Number, required: true },
//   tabletCount: { type: Number, required: true },
//   labReportHash: { type: String, required: true }, // SHA-256 hash stored on blockchain
//   signatures: {
//     productionHead: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
//     qualityChecker: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }
//   },
//   status: { type: String, default: "pending" }, // pending / approved / quarantined
//   alert: { type: String, default: null } // AI alert (suspicious, cloned)
// }, { timestamps: true });

// module.exports = mongoose.model("Batch", batchSchema);

// models/Batch.js
const mongoose = require("mongoose");

const batchSchema = new mongoose.Schema({
  batchNumber: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  units: { type: Number, required: true },
  status: { type: String, default: "Active" }, // Active, Quarantined, Killed
  signatures: {
    productionHead: { type: Boolean, default: false },
    qualityChecker: { type: Boolean, default: false },
  },
  labReportHash: { type: String }, // SHA256 of lab report
  cartonCount: { type: Number, default: 0 },
  boxCount: { type: Number, default: 0 },
  stripCount: { type: Number, default: 0 },
  tabletCount: { type: Number, default: 0 },
  manufacturer: { type: mongoose.Schema.Types.ObjectId, ref: "Manufacturer" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Batch", batchSchema);