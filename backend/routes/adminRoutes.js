const express = require("express");
const router = express.Router();

const User = require("../models/User");
const verifyToken = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");

// Get all users (Admin only)
router.get("/users", verifyToken, checkRole("admin"), async (req,res)=>{
  const users = await User.find();
  res.json(users);
});

//Approve User
router.put("/approve/:id", verifyToken, checkRole("admin"), async (req,res) => {

    await User.findByIdAndUpdate(req.params.id, {
        kycStatus: "approved"
    });
   res.json("User approved")
});

//reject User
router.put("/reject/:id", verifyToken, checkRole("admin"), async (req,res) => {
    await User.findByIdAndUpdate(req.params.id, {
        kycStatus: "rejected"
    })
    res.json("User rejected")
});

module.exports = router;