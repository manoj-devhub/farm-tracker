const mongoose = require("mongoose");

const entrySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["expense", "income"], required: true },
    category: { type: String, required: true, trim: true },
    amount: { type: Number, required: true, min: 0 },
    cropName: { type: String, default: "", trim: true },
    quantity: { type: Number, default: 0, min: 0 },
    unit: { type: String, default: "kg", trim: true },
    activity: { type: String, default: "", trim: true },
    timeSpentHours: { type: Number, default: 0, min: 0 },
    notes: { type: String, default: "", trim: true },
    date: { type: Date, required: true, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Entry", entrySchema);
