import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Leaf,
  LogOut,
  Clock,
  TrendingDown,
  CreditCard,
  Lightbulb,
} from "lucide-react";
import {
  getTodayMenu,
  mockMealSuggestions,
  mockConsumptionStats,
} from "../utils/mockData";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [studentData, setStudentData] = useState(() => {
    const stored = localStorage.getItem("student");
    return stored
      ? JSON.parse(stored)
      : {
          name: "Rajesh Kumar",
          studentId: "STU2024001",
          organizationId: "ORG12345678",
          email: "rajesh@college.edu",
        };
  });

  const [selectedItems, setSelectedItems] = useState<{
    [key: string]: "eat" | "skip" | null;
  }>({});
  const [activeTab, setActiveTab] = useState<
    "menu" | "consumption" | "payment" | "suggestions"
  >("menu");

  const todayMenu = getTodayMenu();

  const handleMenuSelect = (itemId: string, action: "eat" | "skip") => {
    setSelectedItems((prev) => ({
      ...prev,
      [itemId]: action,
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem("student");
    navigate("/");
  };

  const selectedCount = Object.values(selectedItems).filter(
    (v) => v !== null,
  ).length;
  const selectedEatCount = Object.values(selectedItems).filter(
    (v) => v === "eat",
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-600">Welcome back</p>
                <p className="text-lg font-bold text-foreground">
                  {studentData.name}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-foreground hover:bg-gray-100 rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Org ID</p>
                <p className="text-lg font-bold text-foreground">
                  {studentData.studentId}
                </p>
              </div>
              <Clock className="w-8 h-8 text-primary opacity-20" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Selections Made</p>
                <p className="text-lg font-bold text-foreground">
                  {selectedCount}
                </p>
              </div>
              <TrendingDown className="w-8 h-8 text-secondary opacity-20" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Items Eating</p>
                <p className="text-lg font-bold text-primary">
                  {selectedEatCount}
                </p>
              </div>
              <Leaf className="w-8 h-8 text-primary opacity-20" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Spent</p>
                <p className="text-lg font-bold text-foreground">
                  ₹{mockConsumptionStats.totalPayment}
                </p>
              </div>
              <CreditCard className="w-8 h-8 text-secondary opacity-20" />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {[
              { id: "menu", label: "Today's Menu" },
              { id: "consumption", label: "Consumption" },
              { id: "payment", label: "Payment" },
              { id: "suggestions", label: "AI Suggestions" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex-1 px-6 py-4 font-medium text-sm whitespace-nowrap transition ${
                  activeTab === tab.id
                    ? "text-primary border-b-2 border-primary"
                    : "text-gray-600 hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "menu" && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Today's Menu ({todayMenu.date})
                </h2>
                <div className="space-y-3">
                  {todayMenu.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                    >
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {item.cal} cal • ₹{item.price} • {item.category}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleMenuSelect(item.id, "eat")}
                          className={`px-6 py-2 rounded-lg font-medium transition ${
                            selectedItems[item.id] === "eat"
                              ? "bg-primary text-primary-foreground"
                              : "bg-gray-200 text-foreground hover:bg-gray-300"
                          }`}
                        >
                          Eat
                        </button>
                        <button
                          onClick={() => handleMenuSelect(item.id, "skip")}
                          className={`px-6 py-2 rounded-lg font-medium transition ${
                            selectedItems[item.id] === "skip"
                              ? "bg-secondary text-secondary-foreground"
                              : "bg-gray-200 text-foreground hover:bg-gray-300"
                          }`}
                        >
                          Skip
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-6 w-full px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-green-600 transition">
                  Submit Selection
                </button>
              </div>
            )}

            {activeTab === "consumption" && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Your Consumption Stats
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
                    <h3 className="text-sm font-medium text-green-700 mb-2">
                      Total Orders
                    </h3>
                    <p className="text-4xl font-bold text-green-900">
                      {mockConsumptionStats.totalOrders}
                    </p>
                    <p className="text-xs text-green-700 mt-2">
                      Orders placed this month
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
                    <h3 className="text-sm font-medium text-blue-700 mb-2">
                      Food Eaten
                    </h3>
                    <p className="text-4xl font-bold text-blue-900">
                      {mockConsumptionStats.totalFoodEaten}
                    </p>
                    <p className="text-xs text-blue-700 mt-2">Items consumed</p>
                  </div>
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6 border border-orange-200">
                    <h3 className="text-sm font-medium text-orange-700 mb-2">
                      Food Skipped
                    </h3>
                    <p className="text-4xl font-bold text-orange-900">
                      {mockConsumptionStats.totalFoodSkipped}
                    </p>
                    <p className="text-xs text-orange-700 mt-2">
                      Items skipped
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
                    <h3 className="text-sm font-medium text-purple-700 mb-2">
                      Waste %
                    </h3>
                    <p className="text-4xl font-bold text-purple-900">
                      {mockConsumptionStats.wastePercentage.toFixed(1)}%
                    </p>
                    <p className="text-xs text-purple-700 mt-2">
                      Your contribution to waste reduction
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "payment" && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Payment Details
                </h2>
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg p-8 mb-6">
                  <p className="text-gray-600 mb-2">Total Amount Due</p>
                  <p className="text-5xl font-bold text-primary">
                    ₹{mockConsumptionStats.totalPayment}
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    For {mockConsumptionStats.totalFoodEaten} meals this month
                  </p>
                </div>
                <div className="space-y-3">
                  <button className="w-full px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-green-600 transition flex items-center justify-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Pay Now
                  </button>
                  <button className="w-full px-6 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-green-50 transition">
                    View Invoice
                  </button>
                </div>
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-900">
                    💡 You're currently on the 7-day free trial. After this,
                    you'll be charged ₹1,500/month.
                  </p>
                </div>
              </div>
            )}

            {activeTab === "suggestions" && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  AI Meal Suggestions
                </h2>
                <p className="text-gray-600 mb-6">
                  Based on your eating patterns and preferences, here are
                  personalized suggestions:
                </p>
                <div className="space-y-3">
                  {mockMealSuggestions.map((suggestion, idx) => (
                    <div
                      key={idx}
                      className="flex gap-4 p-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg border border-primary/20"
                    >
                      <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <p className="text-foreground text-sm">{suggestion}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
