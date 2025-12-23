import { RequestHandler } from "express";
import {
  SubscriptionResponse,
  PaymentResponse,
  PaymentRequest,
} from "@shared/api";

interface Subscription {
  organizationId: string;
  planName: string;
  startDate: string;
  endDate: string;
  status: "active" | "trial" | "expired";
  price: number;
}

// Simple in-memory subscription store (in production, use MongoDB)
const subscriptions: Subscription[] = [
  {
    organizationId: "ORG12345678",
    planName: "7-Day Free Trial",
    startDate: new Date().toISOString().split("T")[0],
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    status: "trial",
    price: 0,
  },
];

const SUBSCRIPTION_PLANS = {
  trial: {
    name: "7-Day Free Trial",
    duration: 7,
    price: 0,
  },
  india_monthly: {
    name: "Premium Plan - India",
    duration: 30,
    price: 1500,
  },
  international_monthly: {
    name: "Premium Plan - International",
    duration: 30,
    price: 25000,
  },
};

export const getSubscription: RequestHandler = (req, res) => {
  const { organizationId } = req.query;

  if (!organizationId) {
    res.status(400).json({ error: "Organization ID required" });
    return;
  }

  let subscription = subscriptions.find(
    (s) => s.organizationId === organizationId,
  );

  // If no subscription exists, create a trial
  if (!subscription) {
    const startDate = new Date().toISOString().split("T")[0];
    const endDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0];

    subscription = {
      organizationId: organizationId as string,
      planName: "7-Day Free Trial",
      startDate,
      endDate,
      status: "trial",
      price: 0,
    };

    subscriptions.push(subscription);
  }

  res.json(subscription as SubscriptionResponse);
};

export const processPayment: RequestHandler = (req, res) => {
  const { organizationId, planName, amount } = req.body as PaymentRequest;

  if (!organizationId || !planName || !amount) {
    res.status(400).json({
      success: false,
      transactionId: "",
      message: "Missing required fields",
    } as PaymentResponse);
    return;
  }

  // Simulate payment processing
  const transactionId = `PAY${Date.now()}`;
  const startDate = new Date().toISOString().split("T")[0];
  let endDate = new Date();

  if (planName.includes("India")) {
    endDate.setDate(endDate.getDate() + 30);
  } else if (planName.includes("International")) {
    endDate.setDate(endDate.getDate() + 30);
  }

  // Update or create subscription
  const existingIndex = subscriptions.findIndex(
    (s) => s.organizationId === organizationId,
  );

  const newSubscription: Subscription = {
    organizationId,
    planName,
    startDate,
    endDate: endDate.toISOString().split("T")[0],
    status: "active",
    price: amount,
  };

  if (existingIndex >= 0) {
    subscriptions[existingIndex] = newSubscription;
  } else {
    subscriptions.push(newSubscription);
  }

  res.json({
    success: true,
    transactionId,
    message: `Payment of ₹${amount} processed successfully. Subscription updated.`,
  } as PaymentResponse);
};

export const getPlans: RequestHandler = (req, res) => {
  const plans = [
    {
      name: SUBSCRIPTION_PLANS.trial.name,
      price: 0,
      currency: "INR",
      duration: "trial",
      features: [
        "Full access to all features",
        "No credit card required",
        "7 days duration",
      ],
    },
    {
      name: SUBSCRIPTION_PLANS.india_monthly.name,
      price: SUBSCRIPTION_PLANS.india_monthly.price,
      currency: "INR",
      duration: "monthly",
      features: [
        "Advanced analytics",
        "AI meal suggestions",
        "Priority support",
        "NGO integration",
      ],
    },
    {
      name: SUBSCRIPTION_PLANS.international_monthly.name,
      price: SUBSCRIPTION_PLANS.international_monthly.price,
      currency: "INR",
      duration: "monthly",
      features: [
        "Advanced analytics",
        "AI meal suggestions",
        "Priority support",
        "NGO integration",
      ],
    },
  ];

  res.json(plans);
};

export const checkTrialStatus: RequestHandler = (req, res) => {
  const { organizationId } = req.query;

  if (!organizationId) {
    res.status(400).json({ error: "Organization ID required" });
    return;
  }

  const subscription = subscriptions.find(
    (s) => s.organizationId === organizationId,
  );

  if (!subscription) {
    res.json({ isTrialActive: true, daysRemaining: 7 });
    return;
  }

  const endDate = new Date(subscription.endDate);
  const today = new Date();
  const daysRemaining = Math.ceil(
    (endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );

  res.json({
    isTrialActive: subscription.status === "trial",
    daysRemaining: Math.max(0, daysRemaining),
    status: subscription.status,
  });
};
