/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

// Auth
export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  name: string;
  email: string;
  password: string;
  type: "student" | "organization";
  mobile?: string;
  organizationId?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: {
    id: string;
    name: string;
    email: string;
    type: "student" | "organization";
    organizationId?: string;
    studentId?: string;
  };
}

// Menu
export interface MenuItem {
  id: string;
  name: string;
  category: "veg" | "non-veg" | "beverage" | "dessert";
  cal: number;
  price: number;
}

export interface DailyMenuResponse {
  date: string;
  items: MenuItem[];
  organizationId: string;
}

// Orders
export interface StudentOrder {
  id: string;
  studentId: string;
  studentName: string;
  itemId: string;
  itemName: string;
  action: "eat" | "skip";
  date: string;
}

export interface StudentOrderRequest {
  itemId: string;
  action: "eat" | "skip";
}

// Consumption Stats
export interface ConsumptionStats {
  totalOrders: number;
  totalFoodEaten: number;
  totalFoodSkipped: number;
  wastePercentage: number;
  totalPayment: number;
}

// Leftover Food / Donations
export interface LeftoverFood {
  id: string;
  itemName: string;
  quantity: number;
  date: string;
  organizationId: string;
  donatedToNgo: boolean;
  ngoName?: string;
}

export interface DonationResponse {
  id: string;
  itemName: string;
  quantity: number;
  organizationName: string;
  date: string;
  ngoName?: string;
}

// Subscription
export interface SubscriptionPlan {
  name: string;
  price: number;
  currency: string;
  duration: "trial" | "monthly";
  features: string[];
}

export interface SubscriptionResponse {
  organizationId: string;
  planName: string;
  startDate: string;
  endDate: string;
  status: "active" | "trial" | "expired";
  price: number;
}

// Payment
export interface PaymentRequest {
  organizationId: string;
  planName: string;
  amount: number;
}

export interface PaymentResponse {
  success: boolean;
  transactionId: string;
  message: string;
}

// AI Suggestions
export interface MealSuggestion {
  itemName: string;
  reason: string;
  recommendationScore: number;
}

export interface InsightResponse {
  insights: string[];
  topDishes: string[];
  recommendations: MealSuggestion[];
}

// Demo Response (keep existing)
export interface DemoResponse {
  message: string;
}
