import { RequestHandler } from "express";
import { InsightResponse, MealSuggestion } from "@shared/api";

// Simple AI insights based on mock data (in production, use ML models)
const mealInsights = {
  "Paneer Tikka": {
    acceptanceRate: 92,
    reason: "Most popular vegetarian option",
  },
  "Butter Chicken": {
    acceptanceRate: 85,
    reason: "Highly preferred non-veg option",
  },
  "Dal Makhani": {
    acceptanceRate: 65,
    reason: "Good for health-conscious students",
  },
  "Aloo Gobi": {
    acceptanceRate: 55,
    reason: "Light and healthy option",
  },
  Biryani: {
    acceptanceRate: 80,
    reason: "Popular in lunch time",
  },
};

const organizationInsights: Map<
  string,
  {
    topDishes: string[];
    insights: string[];
    mealSuggestions: MealSuggestion[];
  }
> = new Map([
  [
    "ORG12345678",
    {
      topDishes: ["Paneer Tikka", "Butter Chicken", "Biryani"],
      insights: [
        "Paneer Tikka is the most popular dish - 92% acceptance rate",
        "Dal Makhani has 35% skip rate - consider reducing portions",
        "Students prefer non-veg dishes in lunch (70% vs 45% for dinner)",
        "Thursday has 40% higher food waste - try special themed meals",
        "Peak demand is 12:30 PM - 1:30 PM for lunch orders",
      ],
      mealSuggestions: [
        {
          itemName: "Tandoori Chicken",
          reason: "High acceptance rating similar to Paneer Tikka",
          recommendationScore: 0.92,
        },
        {
          itemName: "Chole Bhature",
          reason: "Popular alternative to current menu",
          recommendationScore: 0.85,
        },
        {
          itemName: "Rajma Rice",
          reason: "Cost-effective and nutritious option",
          recommendationScore: 0.78,
        },
      ],
    },
  ],
]);

export const getOrganizationInsights: RequestHandler = (req, res) => {
  const { organizationId } = req.query;

  if (!organizationId) {
    res.status(400).json({ error: "Organization ID required" });
    return;
  }

  const insights =
    organizationInsights.get(organizationId as string) ||
    organizationInsights.get("ORG12345678");

  if (!insights) {
    res.json({
      insights: [
        "Not enough data yet. Add more menu items and student orders.",
      ],
      topDishes: [],
      recommendations: [],
    } as InsightResponse);
    return;
  }

  res.json({
    insights: insights.insights,
    topDishes: insights.topDishes,
    recommendations: insights.mealSuggestions,
  } as InsightResponse);
};

export const getPersonalizedSuggestions: RequestHandler = (req, res) => {
  const { studentId, organizationId } = req.query;

  if (!studentId) {
    res.status(400).json({ error: "Student ID required" });
    return;
  }

  // In production, this would analyze student's past choices
  // and recommend meals accordingly
  const suggestions: MealSuggestion[] = [
    {
      itemName: "Tandoori Chicken",
      reason: "Based on your past preferences, you might like this",
      recommendationScore: 0.88,
    },
    {
      itemName: "Paneer Tikka",
      reason: "92% of students loved it this week",
      recommendationScore: 0.92,
    },
    {
      itemName: "Aloo Gobi",
      reason: "Lighter and healthier - perfect for a balanced meal",
      recommendationScore: 0.75,
    },
    {
      itemName: "Dal Makhani",
      reason: "Rich in protein - good for muscle recovery",
      recommendationScore: 0.72,
    },
  ];

  res.json(suggestions);
};

export const getPredictiveAnalytics: RequestHandler = (req, res) => {
  const { organizationId, date } = req.query;

  if (!organizationId) {
    res.status(400).json({ error: "Organization ID required" });
    return;
  }

  // Simulate predictive analytics
  const dayOfWeek = date
    ? new Date(date as string).getDay()
    : new Date().getDay();
  const wasteThreshold =
    dayOfWeek === 4 ? 40 : dayOfWeek === 5 ? 35 : dayOfWeek === 6 ? 30 : 25; // Thursday has higher waste

  const analytics = {
    estimatedWastePercentage: wasteThreshold,
    recommendedMenuItems: [
      "Paneer Tikka",
      "Tandoori Chicken",
      "Biryani",
      "Raita",
    ],
    peakDemandTime: "12:30 PM - 1:30 PM",
    estimatedStudentCount: 200 + Math.random() * 100,
    wastePrediction: [
      `Based on historical data, ${dayOfWeek === 4 ? "Thursdays" : dayOfWeek === 5 ? "Fridays" : "this day"} typically has ${wasteThreshold}% food waste.`,
      "Consider using smaller portions for less popular items.",
      "Recommend promoting high-acceptance dishes.",
    ],
  };

  res.json(analytics);
};

export const getWasteReductionTips: RequestHandler = (req, res) => {
  const { organizationId } = req.query;

  if (!organizationId) {
    res.status(400).json({ error: "Organization ID required" });
    return;
  }

  const tips = [
    {
      category: "Menu Planning",
      tips: [
        "Rotate less popular items into smaller portions",
        "Feature high-acceptance dishes (>85% rate) prominently",
        "Adjust portion sizes based on student feedback",
      ],
    },
    {
      category: "Operations",
      tips: [
        "Peak demand: 12:30 PM - 1:30 PM, prepare accordingly",
        "Thursdays show 40% higher waste, consider special themed meals",
        "Implement 'made-to-order' system for high-waste items",
      ],
    },
    {
      category: "Student Engagement",
      tips: [
        "Educate students about portion control",
        "Reward students who minimize waste with loyalty points",
        "Display menu suggestions in student app",
      ],
    },
    {
      category: "NGO Integration",
      tips: [
        "Partner with local NGOs for daily food donations",
        "Track donation impact to improve brand reputation",
        "Use donations data in sustainability reports",
      ],
    },
  ];

  res.json(tips);
};
