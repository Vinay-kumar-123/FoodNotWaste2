import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Leaf,
  LogOut,
  Plus,
  BarChart3,
  Users,
  TrendingDown,
  FileText,
  Heart,
} from "lucide-react";
import {
  getTodayMenu,
  mockMenuItems,
  mockStudentOrders,
  mockLeftoverFood,
  mockAiInsights,
  mockConsumptionStats,
} from "../utils/mockData";

export default function OrganizationDashboard() {
  const navigate = useNavigate();
  const [orgData, setOrgData] = useState(() => {
    const stored = localStorage.getItem("organization");
    return stored
      ? JSON.parse(stored)
      : {
          name: "XYZ College Mess",
          organizationId: "ORG12345678",
          email: "mess@college.edu",
        };
  });

  const [activeTab, setActiveTab] = useState<
    "dashboard" | "menu" | "orders" | "ngo" | "ai"
  >("dashboard");
  const [showAddDish, setShowAddDish] = useState(false);
  const [newDish, setNewDish] = useState({
    name: "",
    category: "veg" as const,
    cal: 0,
    price: 0,
  });

  const todayMenu = getTodayMenu();
  const todayOrders = mockStudentOrders;
  const eatenCount = todayOrders.filter((o) => o.action === "eat").length;
  const skipCount = todayOrders.filter((o) => o.action === "skip").length;

  const handleAddDish = (e: React.FormEvent) => {
    e.preventDefault();
    setShowAddDish(false);
    setNewDish({ name: "", category: "veg", cal: 0, price: 0 });
  };

  const handleLogout = () => {
    localStorage.removeItem("organization");
    navigate("/");
  };

  const totalLeftoverFood = mockLeftoverFood.filter((f) => !f.donatedToNgo);
  const donatedFood = mockLeftoverFood.filter((f) => f.donatedToNgo);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-600">Organization</p>
                <p className="text-lg font-bold text-foreground">
                  {orgData.name}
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
                <p className="text-sm text-gray-600 mb-1">Total Students</p>
                <p className="text-lg font-bold text-foreground">245</p>
              </div>
              <Users className="w-8 h-8 text-primary opacity-20" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Today's Orders</p>
                <p className="text-lg font-bold text-foreground">
                  {todayOrders.length}
                </p>
              </div>
              <FileText className="w-8 h-8 text-secondary opacity-20" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Eaten Today</p>
                <p className="text-lg font-bold text-primary">{eatenCount}</p>
              </div>
              <TrendingDown className="w-8 h-8 text-primary opacity-20" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Revenue</p>
                <p className="text-lg font-bold text-foreground">
                  ₹{mockConsumptionStats.totalPayment}
                </p>
              </div>
              <BarChart3 className="w-8 h-8 text-secondary opacity-20" />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {[
              { id: "dashboard", label: "Dashboard" },
              { id: "menu", label: "Menu Management" },
              { id: "orders", label: "Student Orders" },
              { id: "ngo", label: "NGO Donations" },
              { id: "ai", label: "AI Insights" },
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
            {activeTab === "dashboard" && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Dashboard Overview
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Consumption Overview */}
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
                    <h3 className="text-lg font-bold text-green-900 mb-4">
                      Today's Consumption
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-green-700">Food Eaten</span>
                        <span className="text-2xl font-bold text-green-900">
                          {eatenCount}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-green-700">Food Skipped</span>
                        <span className="text-2xl font-bold text-orange-600">
                          {skipCount}
                        </span>
                      </div>
                      <div className="border-t border-green-300 pt-3 flex justify-between items-center">
                        <span className="text-green-700 font-medium">
                          Efficiency Rate
                        </span>
                        <span className="text-2xl font-bold text-green-900">
                          {((eatenCount / todayOrders.length) * 100).toFixed(1)}
                          %
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Revenue Overview */}
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
                    <h3 className="text-lg font-bold text-purple-900 mb-4">
                      Financial Summary
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-purple-700">Monthly Revenue</span>
                        <span className="text-2xl font-bold text-purple-900">
                          ₹{mockConsumptionStats.totalPayment}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-purple-700">Avg per Student</span>
                        <span className="text-2xl font-bold text-purple-900">
                          ₹
                          {(mockConsumptionStats.totalPayment / 245).toFixed(0)}
                        </span>
                      </div>
                      <div className="border-t border-purple-300 pt-3 flex justify-between items-center">
                        <span className="text-purple-700 font-medium">
                          Collection Rate
                        </span>
                        <span className="text-2xl font-bold text-purple-900">
                          95%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "menu" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-foreground">
                    Menu Management
                  </h2>
                  <button
                    onClick={() => setShowAddDish(!showAddDish)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-green-600 transition"
                  >
                    <Plus className="w-4 h-4" />
                    Add Dish
                  </button>
                </div>

                {showAddDish && (
                  <form
                    onSubmit={handleAddDish}
                    className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200"
                  >
                    <div className="grid md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Dish Name"
                        value={newDish.name}
                        onChange={(e) =>
                          setNewDish({ ...newDish, name: e.target.value })
                        }
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                      />
                      <select
                        value={newDish.category}
                        onChange={(e) =>
                          setNewDish({
                            ...newDish,
                            category: e.target.value as
                              | "veg"
                              | "non-veg"
                              | "beverage"
                              | "dessert",
                          })
                        }
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                      >
                        <option value="veg">Vegetarian</option>
                        <option value="non-veg">Non-Vegetarian</option>
                        <option value="beverage">Beverage</option>
                        <option value="dessert">Dessert</option>
                      </select>
                      <input
                        type="number"
                        placeholder="Calories"
                        value={newDish.cal}
                        onChange={(e) =>
                          setNewDish({
                            ...newDish,
                            cal: parseInt(e.target.value) || 0,
                          })
                        }
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                      />
                      <input
                        type="number"
                        placeholder="Price (₹)"
                        value={newDish.price}
                        onChange={(e) =>
                          setNewDish({
                            ...newDish,
                            price: parseInt(e.target.value) || 0,
                          })
                        }
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="mt-4 px-6 py-2 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-green-600 transition"
                    >
                      Add to Menu
                    </button>
                  </form>
                )}

                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Today's Menu
                </h3>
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
                          {item.category} • {item.cal} cal • ₹{item.price}
                        </p>
                      </div>
                      <button className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition font-medium">
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Student Orders
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left px-4 py-3 font-semibold text-foreground">
                          Student Name
                        </th>
                        <th className="text-left px-4 py-3 font-semibold text-foreground">
                          Student ID
                        </th>
                        <th className="text-left px-4 py-3 font-semibold text-foreground">
                          Dish
                        </th>
                        <th className="text-left px-4 py-3 font-semibold text-foreground">
                          Action
                        </th>
                        <th className="text-left px-4 py-3 font-semibold text-foreground">
                          Date
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {todayOrders.map((order) => (
                        <tr
                          key={order.id}
                          className="border-b border-gray-200 hover:bg-gray-50"
                        >
                          <td className="px-4 py-3 text-foreground">
                            {order.studentName}
                          </td>
                          <td className="px-4 py-3 text-foreground text-sm">
                            {order.studentId}
                          </td>
                          <td className="px-4 py-3 text-foreground">
                            {order.itemName}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                order.action === "eat"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-orange-100 text-orange-700"
                              }`}
                            >
                              {order.action === "eat" ? "Eating" : "Skipping"}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-gray-600 text-sm">
                            {order.date}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "ngo" && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  NGO Donations
                </h2>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-green-700 mb-2">
                          Total Donated
                        </p>
                        <p className="text-4xl font-bold text-green-900">
                          {donatedFood.length}
                        </p>
                        <p className="text-xs text-green-700 mt-2">
                          Items donated this month
                        </p>
                      </div>
                      <Heart className="w-12 h-12 text-green-300" />
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
                    <div>
                      <p className="text-sm text-blue-700 mb-2">
                        Pending Donation
                      </p>
                      <p className="text-4xl font-bold text-blue-900">
                        {totalLeftoverFood.length}
                      </p>
                      <p className="text-xs text-blue-700 mt-2">
                        Items ready for pickup
                      </p>
                    </div>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Recently Donated
                </h3>
                <div className="space-y-3">
                  {donatedFood.map((food) => (
                    <div
                      key={food.id}
                      className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200"
                    >
                      <div>
                        <h4 className="font-semibold text-foreground">
                          {food.itemName}
                        </h4>
                        <p className="text-sm text-gray-600">
                          Quantity: {food.quantity} • Donated: {food.date}
                        </p>
                        {food.ngoName && (
                          <p className="text-sm text-green-700 font-medium mt-1">
                            📍 {food.ngoName}
                          </p>
                        )}
                      </div>
                      <Heart className="w-6 h-6 text-green-600" />
                    </div>
                  ))}
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-4 mt-8">
                  Mark as Donation
                </h3>
                <div className="space-y-3">
                  {totalLeftoverFood.map((food) => (
                    <div
                      key={food.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100"
                    >
                      <div>
                        <h4 className="font-semibold text-foreground">
                          {food.itemName}
                        </h4>
                        <p className="text-sm text-gray-600">
                          Quantity: {food.quantity} • Date: {food.date}
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-green-600 transition">
                        Mark as Donated
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "ai" && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  AI Insights & Recommendations
                </h2>
                <div className="space-y-4">
                  {mockAiInsights.map((insight, idx) => (
                    <div
                      key={idx}
                      className="flex gap-4 p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/30"
                    >
                      <BarChart3 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <p className="text-foreground text-sm font-medium">
                        {insight}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="font-bold text-blue-900 mb-3">
                    📊 Waste Reduction Metrics
                  </h3>
                  <ul className="space-y-2 text-sm text-blue-900">
                    <li>✓ Average waste reduced by 12% using AI suggestions</li>
                    <li>✓ Student satisfaction improved by 18%</li>
                    <li>✓ Food donations increased by 25%</li>
                    <li>✓ Estimated cost savings: ₹50,000 per month</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
