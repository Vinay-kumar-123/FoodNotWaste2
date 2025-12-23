import { RequestHandler } from "express";
import {
  StudentOrder,
  StudentOrderRequest,
  ConsumptionStats,
} from "@shared/api";

// Simple in-memory orders store (in production, use MongoDB)
const orders: StudentOrder[] = [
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

export const submitOrder: RequestHandler = (req, res) => {
  const { studentId, studentName, itemId, itemName, action, organizationId } =
    req.body;

  if (!studentId || !itemId || !action) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const newOrder: StudentOrder = {
    id: `order${Date.now()}`,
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
};

export const getTodayOrders: RequestHandler = (req, res) => {
  const { organizationId } = req.query;

  if (!organizationId) {
    res.status(400).json({ error: "Organization ID required" });
    return;
  }

  const today = new Date().toISOString().split("T")[0];
  const todayOrders = orders.filter((o) => o.date === today);

  res.json(todayOrders);
};

export const getStudentOrders: RequestHandler = (req, res) => {
  const { studentId } = req.query;

  if (!studentId) {
    res.status(400).json({ error: "Student ID required" });
    return;
  }

  const studentOrders = orders.filter((o) => o.studentId === studentId);

  res.json(studentOrders);
};

export const getConsumptionStats: RequestHandler = (req, res) => {
  const { organizationId, startDate, endDate } = req.query;

  if (!organizationId) {
    res.status(400).json({ error: "Organization ID required" });
    return;
  }

  const filteredOrders = orders.filter((o) => {
    const orderDate = new Date(o.date);
    const start = startDate ? new Date(startDate as string) : new Date(0);
    const end = endDate ? new Date(endDate as string) : new Date();

    return orderDate >= start && orderDate <= end;
  });

  const eatCount = filteredOrders.filter((o) => o.action === "eat").length;
  const skipCount = filteredOrders.filter((o) => o.action === "skip").length;
  const totalOrders = filteredOrders.length;

  const stats: ConsumptionStats = {
    totalOrders,
    totalFoodEaten: eatCount,
    totalFoodSkipped: skipCount,
    wastePercentage: totalOrders > 0 ? (skipCount / totalOrders) * 100 : 0,
    totalPayment: eatCount * 100, // Approximate payment
  };

  res.json(stats);
};
