import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Leaf,
  LogOut,
  Heart,
  TrendingUp,
  Map,
  Calendar,
  Users,
} from "lucide-react";

interface Donation {
  id: string;
  itemName: string;
  quantity: number;
  organizationName: string;
  organizationLocation: string;
  date: string;
  ngoName: string;
}

const mockDonations: Donation[] = [
  {
    id: "1",
    itemName: "Paneer Tikka",
    quantity: 5,
    organizationName: "XYZ College Mess",
    organizationLocation: "Delhi",
    date: new Date(Date.now() - 86400000).toISOString().split("T")[0],
    ngoName: "Food for All Foundation",
  },
  {
    id: "2",
    itemName: "Dal Makhani",
    quantity: 3,
    organizationName: "ABC University Canteen",
    organizationLocation: "Mumbai",
    date: new Date(Date.now() - 172800000).toISOString().split("T")[0],
    ngoName: "Hunger Relief NGO",
  },
  {
    id: "3",
    itemName: "Butter Chicken",
    quantity: 8,
    organizationName: "Delhi College Mess",
    organizationLocation: "Delhi",
    date: new Date(Date.now() - 259200000).toISOString().split("T")[0],
    ngoName: "Food for All Foundation",
  },
  {
    id: "4",
    itemName: "Aloo Gobi",
    quantity: 4,
    organizationName: "Tech Institute Mess",
    organizationLocation: "Bangalore",
    date: new Date(Date.now() - 345600000).toISOString().split("T")[0],
    ngoName: "Community Care NGO",
  },
  {
    id: "5",
    itemName: "Biryani",
    quantity: 6,
    organizationName: "XYZ College Mess",
    organizationLocation: "Delhi",
    date: new Date().toISOString().split("T")[0],
    ngoName: "Food for All Foundation",
  },
];

const mockOrganizations = [
  {
    id: "ORG12345678",
    name: "XYZ College Mess",
    location: "Delhi",
    totalDonations: 3,
    status: "active",
  },
  {
    id: "ORG87654321",
    name: "ABC University Canteen",
    location: "Mumbai",
    totalDonations: 1,
    status: "active",
  },
  {
    id: "ORG11223344",
    name: "Tech Institute Mess",
    location: "Bangalore",
    totalDonations: 1,
    status: "active",
  },
  {
    id: "ORG55667788",
    name: "Delhi College Mess",
    location: "Delhi",
    totalDonations: 1,
    status: "inactive",
  },
];

export default function NgoDashboard() {
  const navigate = useNavigate();
  const [ngoData] = useState({
    name: "Food for All Foundation",
    email: "contact@foodforall.org",
    location: "Delhi NCR",
  });

  const [activeTab, setActiveTab] = useState<
    "donations" | "organizations" | "impact"
  >("donations");
  const [filterDate, setFilterDate] = useState<string>("");

  const totalQuantity = mockDonations.reduce(
    (sum, donation) => sum + donation.quantity,
    0,
  );
  const uniqueOrganizations = new Set(
    mockDonations.map((d) => d.organizationName),
  ).size;

  const filteredDonations = filterDate
    ? mockDonations.filter((d) => d.date === filterDate)
    : mockDonations;

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-600">NGO</p>
                <p className="text-lg font-bold text-foreground">
                  {ngoData.name}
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
                <p className="text-sm text-gray-600 mb-1">Total Donations</p>
                <p className="text-lg font-bold text-foreground">
                  {mockDonations.length}
                </p>
              </div>
              <Heart className="w-8 h-8 text-red-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Quantity</p>
                <p className="text-lg font-bold text-foreground">
                  {totalQuantity} portions
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600 opacity-20" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Partners</p>
                <p className="text-lg font-bold text-foreground">
                  {uniqueOrganizations}
                </p>
              </div>
              <Users className="w-8 h-8 text-primary opacity-20" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">People Helped</p>
                <p className="text-lg font-bold text-foreground">
                  {totalQuantity * 2}
                </p>
              </div>
              <Leaf className="w-8 h-8 text-primary opacity-20" />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {[
              { id: "donations", label: "Donations Received" },
              { id: "organizations", label: "Partner Organizations" },
              { id: "impact", label: "Impact Report" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex-1 px-6 py-4 font-medium text-sm whitespace-nowrap transition ${
                  activeTab === tab.id
                    ? "text-red-600 border-b-2 border-red-600"
                    : "text-gray-600 hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "donations" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-foreground">
                    Donations Received
                  </h2>
                  <input
                    type="date"
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                  />
                </div>

                <div className="space-y-3">
                  {filteredDonations.length > 0 ? (
                    filteredDonations.map((donation) => (
                      <div
                        key={donation.id}
                        className="flex items-center justify-between p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg border border-red-200 hover:border-red-300 transition"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <Heart className="w-5 h-5 text-red-500" />
                            <div>
                              <h3 className="font-semibold text-foreground">
                                {donation.itemName}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {donation.organizationName} •{" "}
                                {donation.organizationLocation}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg text-foreground">
                            {donation.quantity}
                          </p>
                          <p className="text-xs text-gray-600">portions</p>
                          <p className="text-xs text-gray-600 mt-1">
                            {donation.date}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-600">No donations on this date</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "organizations" && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Partner Organizations
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {mockOrganizations.map((org) => (
                    <div
                      key={org.id}
                      className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-foreground">
                            {org.name}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                            <Map className="w-4 h-4" />
                            {org.location}
                          </div>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            org.status === "active"
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {org.status === "active" ? "Active" : "Inactive"}
                        </span>
                      </div>
                      <div className="border-t border-blue-300 pt-4">
                        <p className="text-sm text-gray-600">
                          Total Donations Received
                        </p>
                        <p className="text-3xl font-bold text-blue-900 mt-2">
                          {org.totalDonations}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "impact" && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Social Impact Report
                </h2>

                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
                    <Heart className="w-8 h-8 text-green-600 mb-3" />
                    <p className="text-sm text-green-700 mb-2">
                      Meals Provided
                    </p>
                    <p className="text-4xl font-bold text-green-900">
                      {totalQuantity * 2}
                    </p>
                    <p className="text-xs text-green-700 mt-2">
                      People benefited this month
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
                    <TrendingUp className="w-8 h-8 text-blue-600 mb-3" />
                    <p className="text-sm text-blue-700 mb-2">
                      Food Waste Reduced
                    </p>
                    <p className="text-4xl font-bold text-blue-900">
                      {(totalQuantity * 0.5).toFixed(0)} kg
                    </p>
                    <p className="text-xs text-blue-700 mt-2">
                      Diverted from landfills
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
                    <Calendar className="w-8 h-8 text-purple-600 mb-3" />
                    <p className="text-sm text-purple-700 mb-2">
                      Community Days
                    </p>
                    <p className="text-4xl font-bold text-purple-900">
                      {mockDonations.length}
                    </p>
                    <p className="text-xs text-purple-700 mt-2">
                      Donation days recorded
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-6 border border-gray-200">
                    <h3 className="font-bold text-foreground mb-4">
                      Top Contributing Organizations
                    </h3>
                    <div className="space-y-3">
                      {mockOrganizations
                        .filter((o) => o.status === "active")
                        .sort((a, b) => b.totalDonations - a.totalDonations)
                        .map((org, idx) => (
                          <div
                            key={org.id}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded"
                          >
                            <div className="flex items-center gap-3">
                              <span className="flex items-center justify-center w-6 h-6 bg-red-500 text-white rounded-full text-xs font-bold">
                                {idx + 1}
                              </span>
                              <span className="text-sm font-medium">
                                {org.name}
                              </span>
                            </div>
                            <span className="text-sm font-bold text-red-600">
                              {org.totalDonations}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-6 border border-gray-200">
                    <h3 className="font-bold text-foreground mb-4">
                      Most Donated Items
                    </h3>
                    <div className="space-y-3">
                      {[
                        { item: "Paneer Tikka", count: 5 },
                        { item: "Biryani", count: 6 },
                        { item: "Butter Chicken", count: 8 },
                        { item: "Dal Makhani", count: 3 },
                      ]
                        .sort((a, b) => b.count - a.count)
                        .map((dish, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded"
                          >
                            <span className="text-sm font-medium">
                              {dish.item}
                            </span>
                            <span className="text-sm font-bold text-green-600">
                              {dish.count} portions
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg border border-red-200">
                  <h3 className="font-bold text-red-900 mb-4">
                    Social Impact Summary
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-red-900">
                    <div>
                      <p>✓ {totalQuantity * 2} lives touched this month</p>
                      <p className="mt-2">
                        ✓ {(totalQuantity * 0.5).toFixed(0)}kg food waste
                        prevented
                      </p>
                    </div>
                    <div>
                      <p>✓ {uniqueOrganizations} partner organizations</p>
                      <p className="mt-2">
                        ✓ Community impact in multiple cities
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
