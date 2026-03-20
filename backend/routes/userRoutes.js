const express = require("express");
const router = express.Router();
const upload = require("../config/multer");
const verifyToken = require("../middleware/authMiddleware");
const { updateProfile, getProfile } = require("../controllers/userController");

// update profile
router.post("/profile", verifyToken, upload.single("image"), updateProfile);

// get profile
router.get("/profile", verifyToken, getProfile);

module.exports = router;