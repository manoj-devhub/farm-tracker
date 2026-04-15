const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

router.use(auth);

router.get("/profile", async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch farmer details", error: error.message });
  }
});

router.put("/profile", async (req, res) => {
  try {
    const allowedUpdates = ["name", "phone", "village", "district", "state", "farmName", "landSizeAcres"];
    const updates = {};

    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    if (updates.landSizeAcres !== undefined) {
      updates.landSizeAcres = Number(updates.landSizeAcres) || 0;
    }

    const user = await User.findByIdAndUpdate(req.userId, updates, { new: true, runValidators: true }).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update farmer details", error: error.message });
  }
});

module.exports = router;
