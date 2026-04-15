const express = require("express");
const mongoose = require("mongoose");
const Entry = require("../models/Entry");
const auth = require("../middleware/auth");

const router = express.Router();

const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

router.use(auth);

router.get("/", async (req, res) => {
  try {
    const entries = await Entry.find({ user: req.userId }).sort({ date: -1, createdAt: -1 });
    return res.json(entries);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch entries", error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { type, category, amount, date, notes, activity, timeSpentHours, cropName, quantity, unit } = req.body;
    if (!type || !category || amount === undefined) {
      return res.status(400).json({ message: "Type, category and amount are required" });
    }

    const entry = await Entry.create({
      user: req.userId,
      type,
      category,
      amount: Number(amount),
      date: date || new Date(),
      notes: notes || "",
      activity: activity || "",
      timeSpentHours: Number(timeSpentHours) || 0,
      cropName: cropName || "",
      quantity: Number(quantity) || 0,
      unit: unit || "kg"
    });
    return res.status(201).json(entry);
  } catch (error) {
    return res.status(500).json({ message: "Failed to create entry", error: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updates = { ...req.body };
    if (updates.amount !== undefined) updates.amount = Number(updates.amount);
    if (updates.timeSpentHours !== undefined) updates.timeSpentHours = Number(updates.timeSpentHours);
    if (updates.quantity !== undefined) updates.quantity = Number(updates.quantity);

    const entry = await Entry.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      updates,
      { new: true, runValidators: true }
    );
    if (!entry) return res.status(404).json({ message: "Entry not found" });
    return res.json(entry);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update entry", error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const entry = await Entry.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!entry) return res.status(404).json({ message: "Entry not found" });
    return res.json({ message: "Entry deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete entry", error: error.message });
  }
});

router.get("/summary", async (req, res) => {
  try {
    const userObjectId = new mongoose.Types.ObjectId(req.userId);
    const now = new Date();
    const todayStart = startOfDay(now);
    const weekStart = startOfDay(new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000));
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const totals = await Entry.aggregate([
      { $match: { user: userObjectId } },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" }
        }
      }
    ]);

    const totalExpenses = totals.find((t) => t._id === "expense")?.total || 0;
    const totalIncome = totals.find((t) => t._id === "income")?.total || 0;

    const [daily, weekly, monthly, chart, timeSpent, cropStats] = await Promise.all([
      Entry.aggregate([
        { $match: { user: userObjectId, type: "expense", date: { $gte: todayStart } } },
        { $group: { _id: null, total: { $sum: "$amount" } } }
      ]),
      Entry.aggregate([
        { $match: { user: userObjectId, type: "expense", date: { $gte: weekStart } } },
        { $group: { _id: null, total: { $sum: "$amount" } } }
      ]),
      Entry.aggregate([
        { $match: { user: userObjectId, type: "expense", date: { $gte: monthStart } } },
        { $group: { _id: null, total: { $sum: "$amount" } } }
      ]),
      Entry.aggregate([
        { $match: { user: userObjectId, type: "expense" } },
        {
          $group: {
            _id: "$category",
            amount: { $sum: "$amount" }
          }
        },
        { $sort: { amount: -1 } }
      ]),
      Entry.aggregate([
        { $match: { user: userObjectId } },
        {
          $group: {
            _id: null,
            totalHours: { $sum: "$timeSpentHours" }
          }
        }
      ]),
      Entry.aggregate([
        { $match: { user: userObjectId, type: "income", cropName: { $ne: "" } } },
        {
          $group: {
            _id: { cropName: "$cropName", unit: "$unit" },
            totalQuantity: { $sum: "$quantity" },
            totalIncome: { $sum: "$amount" }
          }
        },
        { $sort: { totalIncome: -1 } }
      ])
    ]);

    return res.json({
      totalExpenses,
      totalIncome,
      profit: totalIncome - totalExpenses,
      spending: {
        daily: daily[0]?.total || 0,
        weekly: weekly[0]?.total || 0,
        monthly: monthly[0]?.total || 0
      },
      chart,
      totalTimeSpentHours: timeSpent[0]?.totalHours || 0,
      cropStats: cropStats.map((crop) => ({
        cropName: crop._id.cropName,
        unit: crop._id.unit || "kg",
        totalQuantity: crop.totalQuantity || 0,
        totalIncome: crop.totalIncome || 0
      }))
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch summary", error: error.message });
  }
});

module.exports = router;
