const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { name, email, password, aadhaar, pan } = req.body;

    // Check all required fields
    if (!name || !email || !password || !aadhaar || !pan) {
      return res.status(400).json("All fields are required");
    }

    // Aadhaar validation  
    if (!/^\d{12}$/.test(aadhaar)) {
      return res.status(400).json("Invalid Aadhaar (must be 12 digits)");
    }

    // PAN validation  
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan)) {
      return res.status(400).json("Invalid PAN format");
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json("User already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    const user = new User({
      name,
      email,
      password: hashedPassword,
      aadhaar,
      pan
    });

    await user.save();

    res.json("Registered. Wait for admin approval.");

  } catch (err) {
    console.log(err);
    res.status(500).json("Server Error");
  }
};

exports.login = async (req,res)=>{

  const {email,password} = req.body;

  const user = await User.findOne({email});

  if(!user) return res.status(404).json("User not found");

  const valid = await bcrypt.compare(password,user.password);

  if(!valid) return res.status(400).json("Invalid password");

  const token = jwt.sign(
    {id:user._id, role:user.role},
    "secretkey",
    {expiresIn:"10d"}
  );

  res.json({token,user});
};