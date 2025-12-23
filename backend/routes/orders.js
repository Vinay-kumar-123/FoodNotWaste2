import express from "express";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();

// In-memory orders store
let orders = [
  {
    id: "o1",
    studentId: "STU2024001",
    studentName: "Rajesh Kumar",
    itemId: "1",
    itemName: "Butter Chicken",
    action: "eat",
    date: new Date().toISOString().split("T")[0],
  },
  {
    id: "o2",
    studentId: "STU2024002",
    studentName: "Priya Singh",
    itemId: "2",
    itemName: "Paneer Tikka",
    action: "eat",
    date: new Date().toISOString().split("T")[0],
  },
  {
    id: "o3",
    studentId: "STU2024003",
    studentName: "Amit Patel",
    itemId: "3",
    itemName: "Dal Makhani",
    action: "skip",
    date: new Date().toISOString().split("T")[0],
  },
];

router.post("/submit", (req, res) => {
  try {
    const { studentId, studentName, itemId, itemName, action } = req.body;

    if (!studentId || !itemId || !action) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newOrder = {
      id: uuidv4(),
      studentId,
      studentName: studentName || "Student",
      itemId,
      itemName: itemName || "Item",
      action,
      date: new Date().toISOString().split("T")[0],
    };

    orders.push(newOrder);

    res.status(201).json({
      success: true,
      message: "Order submitted successfully",
      order: newOrder,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/today", (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];
    const todayOrders = orders.filter((o) => o.date === today);
    res.json(todayOrders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/student", (req, res) => {
  try {
    const { studentId } = req.query;

    if (!studentId) {
      return res.status(400).json({ error: "Student ID required" });
    }

    const studentOrders = orders.filter((o) => o.studentId === studentId);
    res.json(studentOrders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/stats", (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let filteredOrders = orders;

    if (startDate) {
      const start = new Date(startDate);
      filteredOrders = filteredOrders.filter((o) => new Date(o.date) >= start);
    }

    if (endDate) {
      const end = new Date(endDate);
      filteredOrders = filteredOrders.filter((o) => new Date(o.date) <= end);
    }

    const eatCount = filteredOrders.filter((o) => o.action === "eat").length;
    const skipCount = filteredOrders.filter((o) => o.action === "skip").length;
    const totalOrders = filteredOrders.length;

    const stats = {
      totalOrders,
      totalFoodEaten: eatCount,
      totalFoodSkipped: skipCount,
      wastePercentage: totalOrders > 0 ? (skipCount / totalOrders) * 100 : 0,
      totalPayment: eatCount * 100,
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
