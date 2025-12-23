import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { handleSignup, handleLogin } from "./routes/auth";
import { getTodayMenu, uploadMenu, getMenuHistory } from "./routes/menu";
import {
  submitOrder,
  getTodayOrders,
  getStudentOrders,
  getConsumptionStats,
} from "./routes/orders";
import {
  markForDonation,
  getLeftoverFood,
  addLeftoverFood,
  getNgoDonations,
  getDonationStats,
} from "./routes/donations";
import {
  getSubscription,
  processPayment,
  getPlans,
  checkTrialStatus,
} from "./routes/subscription";
import {
  getOrganizationInsights,
  getPersonalizedSuggestions,
  getPredictiveAnalytics,
  getWasteReductionTips,
} from "./routes/ai";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Auth routes
  app.post("/api/auth/signup", handleSignup);
  app.post("/api/auth/login", handleLogin);

  // Menu routes
  app.get("/api/menu/today", getTodayMenu);
  app.post("/api/menu/upload", uploadMenu);
  app.get("/api/menu/history", getMenuHistory);

  // Orders routes
  app.post("/api/orders/submit", submitOrder);
  app.get("/api/orders/today", getTodayOrders);
  app.get("/api/orders/student", getStudentOrders);
  app.get("/api/orders/stats", getConsumptionStats);

  // Donations/NGO routes
  app.post("/api/donations/mark", markForDonation);
  app.get("/api/donations/leftover", getLeftoverFood);
  app.post("/api/donations/add", addLeftoverFood);
  app.get("/api/donations/ngo", getNgoDonations);
  app.get("/api/donations/stats", getDonationStats);

  // Subscription routes
  app.get("/api/subscription/get", getSubscription);
  app.post("/api/subscription/payment", processPayment);
  app.get("/api/subscription/plans", getPlans);
  app.get("/api/subscription/trial-status", checkTrialStatus);

  // AI routes
  app.get("/api/ai/insights", getOrganizationInsights);
  app.get("/api/ai/suggestions", getPersonalizedSuggestions);
  app.get("/api/ai/analytics", getPredictiveAnalytics);
  app.get("/api/ai/tips", getWasteReductionTips);

  return app;
}
