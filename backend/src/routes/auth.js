const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

const toAuthPayload = (user, token) => ({
  token,
  user: {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone || "",
    village: user.village || "",
    district: user.district || "",
    state: user.state || "",
    farmName: user.farmName || "",
    landSizeAcres: user.landSizeAcres || 0
  }
});

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, phone, village, district, state, farmName, landSizeAcres } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hash,
      phone: phone || "",
      village: village || "",
      district: district || "",
      state: state || "",
      farmName: farmName || "",
      landSizeAcres: Number(landSizeAcres) || 0
    });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    return res.status(201).json(toAuthPayload(user, token));
  } catch (error) {
    return res.status(500).json({ message: "Signup failed", error: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    return res.json(toAuthPayload(user, token));
  } catch (error) {
    return res.status(500).json({ message: "Login failed", error: error.message });
  }
});

module.exports = router;
