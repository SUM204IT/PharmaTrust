// routes/manufacturerRoutes.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const manufacturerController = require("../controllers/manufacturerController");
const batchController = require("../controllers/batchController");
const multer = require("multer");
const upload = multer(); // memory storage for lab report

// Auth
router.post("/signup", manufacturerController.signup);
router.post("/login", manufacturerController.login);

// Protected routes
router.get("/me", auth, manufacturerController.getMe);

// Batches
router.get("/batches/my", auth, batchController.getMyBatches);
router.post("/batches/create", auth, upload.single("labReport"), batchController.createBatch);
router.post("/batches/sign", auth, batchController.signBatch);
router.post("/batches/quarantine", auth, batchController.quarantineBatch);

module.exports = router;