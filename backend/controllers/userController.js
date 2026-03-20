const User = require("../models/User");

// UPDATE PROFILE
exports.updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    user.name = req.body.name;
    user.phone = req.body.phone;

    if (req.file) {
      user.profilePic = req.file.filename;
    }

    await user.save();

    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json("Error updating profile");
  }
};

// GET PROFILE
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user);
  } catch (err) {
    res.status(500).json("Error fetching profile");
  }
};