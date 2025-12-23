"use client";

import Link from "next/link";
import { Heart, TrendingUp, Users, Leaf, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";

export default function NgoDashboard() {
  const mockDonations = [
    {
      id: "1",
      itemName: "Paneer Tikka",
      quantity: 5,
      organizationName: "XYZ College Mess",
      date: "2024-01-15",
    },
    {
      id: "2",
      itemName: "Butter Chicken",
      quantity: 8,
      organizationName: "ABC University Canteen",
      date: "2024-01-16",
    },
    {
      id: "3",
      itemName: "Dal Makhani",
      quantity: 3,
      organizationName: "Tech Institute Mess",
      date: "2024-01-17",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-600">NGO Portal</p>
                <p className="text-lg font-bold text-foreground">
                  Food for All Foundation
                </p>
              </div>
            </Link>
            <Link href="/">
              <Button variant="ghost">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardBody>
              <p className="text-sm text-gray-600 mb-1">Total Donations</p>
              <p className="text-lg font-bold text-foreground">42</p>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <p className="text-sm text-gray-600 mb-1">Total Quantity</p>
              <p className="text-lg font-bold text-foreground">156 portions</p>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <p className="text-sm text-gray-600 mb-1">
                Partner Organizations
              </p>
              <p className="text-lg font-bold text-primary">12</p>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <p className="text-sm text-gray-600 mb-1">People Helped</p>
              <p className="text-lg font-bold text-foreground">312</p>
            </CardBody>
          </Card>
        </div>

        {/* Donations */}
        <Card>
          <CardBody>
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Recent Donations
            </h2>

            <div className="space-y-3">
              {mockDonations.map((donation) => (
                <div
                  key={donation.id}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg border border-red-200"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <Heart className="w-5 h-5 text-red-500" />
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {donation.itemName}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {donation.organizationName}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg text-foreground">
                      {donation.quantity}
                    </p>
                    <p className="text-xs text-gray-600">portions</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Impact Section */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardBody>
              <Heart className="w-8 h-8 text-green-600 mb-3" />
              <p className="text-sm text-green-700 mb-2">Meals Provided</p>
              <p className="text-4xl font-bold text-green-900">312</p>
              <p className="text-xs text-green-700 mt-2">
                People benefited this month
              </p>
            </CardBody>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardBody>
              <TrendingUp className="w-8 h-8 text-blue-600 mb-3" />
              <p className="text-sm text-blue-700 mb-2">Food Waste Reduced</p>
              <p className="text-4xl font-bold text-blue-900">78 kg</p>
              <p className="text-xs text-blue-700 mt-2">
                Diverted from landfills
              </p>
            </CardBody>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardBody>
              <Users className="w-8 h-8 text-purple-600 mb-3" />
              <p className="text-sm text-purple-700 mb-2">
                Partner Organizations
              </p>
              <p className="text-4xl font-bold text-purple-900">12</p>
              <p className="text-xs text-purple-700 mt-2">
                Active partnerships
              </p>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
