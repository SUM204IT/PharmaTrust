// const Batch = require("../models/Batch");
// const ScanLog = require("../models/ScanLog");
// const crypto = require("crypto");

// // Create new batch (Manufacturer)
// exports.createBatch = async (req, res) => {
//   try {
//     const { batchNumber, cartonCount, boxCount, stripCount, tabletCount, labReport } = req.body;
    
//     // Hash lab report for blockchain anchor simulation
//     const labReportHash = crypto.createHash("sha256").update(labReport).digest("hex");

//     const batch = await Batch.create({
//       manufacturerId: req.user._id,
//       batchNumber,
//       cartonCount,
//       boxCount,
//       stripCount,
//       tabletCount,
//       labReportHash,
//       signatures: { productionHead: null, qualityChecker: null },
//       status: "pending",
//     });

//     res.status(201).json(batch);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // Sign batch (Multi-sig)
// exports.signBatch = async (req, res) => {
//   try {
//     const { batchId, role } = req.body;
//     const batch = await Batch.findById(batchId);
//     if (!batch) return res.status(404).json({ message: "Batch not found" });

//     // Only Production Head or Quality Checker can sign
//     if (!["productionHead", "qualityChecker"].includes(role))
//       return res.status(403).json({ message: "Invalid role for signing" });

//     batch.signatures[role] = req.user._id;

//     // If both signatures present, batch becomes approved
//     if (batch.signatures.productionHead && batch.signatures.qualityChecker)
//       batch.status = "approved";

//     await batch.save();
//     res.json(batch);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // Scan batch (Role-based & Geo-validation)
// exports.scanBatch = async (req, res) => {
//   try {
//     const { batchId, role, location } = req.body;
//     const batch = await Batch.findById(batchId);
//     if (!batch) return res.status(404).json({ message: "Batch not found" });

//     // Find previous scan by same user/role
//     let scanLog = await ScanLog.findOne({ batchId, userId: req.user._id });
//     if (!scanLog) {
//       scanLog = await ScanLog.create({
//         batchId,
//         userId: req.user._id,
//         role,
//         location,
//         scanCount: 1,
//       });
//     } else {
//       // Increment scan count
//       scanLog.scanCount += 1;
//       scanLog.lastScanAt = new Date();

//       // Check geographic anomaly (if distance > 1000 km)
//       const prevLoc = scanLog.location;
//       const distance = getDistanceKm(prevLoc, location);
//       if (distance > 1000) {
//         return res.json({ alert: "Geographic anomaly detected!", batch, scanLog });
//       }

//       scanLog.location = location;
//       await scanLog.save();
//     }

//     // Trigger AI alert if scan count exceeds 5
//     if (scanLog.scanCount > 5) {
//       return res.json({ alert: "Suspicious/Cloned batch detected!", batch, scanLog });
//     }

//     res.json({ batch, scanLog });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // Kill switch / Quarantine batch
// exports.quarantineBatch = async (req, res) => {
//   try {
//     const { batchId } = req.body;
//     const batch = await Batch.findById(batchId);
//     if (!batch) return res.status(404).json({ message: "Batch not found" });

//     batch.status = "quarantined";
//     await batch.save();
//     res.json(batch);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // Helper function: Haversine formula
// function getDistanceKm(loc1, loc2) {
//   const toRad = deg => (deg * Math.PI) / 180;
//   const R = 6371; // Earth radius km
//   const dLat = toRad(loc2.lat - loc1.lat);
//   const dLon = toRad(loc2.lng - loc1.lng);
//   const lat1 = toRad(loc1.lat);
//   const lat2 = toRad(loc2.lat);

//   const a =
//     Math.sin(dLat / 2) ** 2 +
//     Math.sin(dLon / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
//   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//   return R * c;
// }

// controllers/batchController.js
const Batch = require("../models/Batch");
const crypto = require("crypto");

// Get all batches of logged-in manufacturer
exports.getMyBatches = async (req, res) => {
  try {
    const batches = await Batch.find({ manufacturer: req.user.id });
    res.json(batches);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Create new batch
exports.createBatch = async (req, res) => {
  try {
    const { name, units, cartonCount, boxCount, stripCount, tabletCount } = req.body;
    const labReport = req.file; // uploaded file
    const labHash = labReport ? crypto.createHash("sha256").update(labReport.buffer).digest("hex") : null;

    const batchNumber = `BT-${Date.now()}`;

    const batch = await Batch.create({
      batchNumber,
      name,
      units,
      signatures: { productionHead: false, qualityChecker: false },
      labReportHash: labHash,
      cartonCount,
      boxCount,
      stripCount,
      tabletCount,
      manufacturer: req.user.id,
    });

    res.status(201).json(batch);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Sign batch (multi-sig)
exports.signBatch = async (req, res) => {
  try {
    const { batchId, role } = req.body;
    const batch = await Batch.findById(batchId);
    if (!batch) return res.status(404).json({ message: "Batch not found" });

    if (!["productionHead", "qualityChecker"].includes(role))
      return res.status(400).json({ message: "Invalid role" });

    batch.signatures[role] = true;
    await batch.save();
    res.json(batch);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Quarantine batch
exports.quarantineBatch = async (req, res) => {
  try {
    const { batchId } = req.body;
    const batch = await Batch.findById(batchId);
    if (!batch) return res.status(404).json({ message: "Batch not found" });

    batch.status = "Quarantined";
    await batch.save();
    res.json(batch);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};