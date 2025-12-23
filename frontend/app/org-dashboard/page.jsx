"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Leaf, LogOut } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";

export default function OrganizationDashboard() {
  const router = useRouter();
  const [organization, setOrganization] = useState(null);

  useEffect(() => {
    const storedOrg = localStorage.getItem("organization");
    if (!storedOrg) {
      router.push("/org-signup");
      return;
    }
    setOrganization(JSON.parse(storedOrg));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("organization");
    router.push("/");
  };

  if (!organization) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-600">Organization</p>
                <p className="text-lg font-bold text-foreground">
                  {organization.name}
                </p>
              </div>
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-foreground hover:bg-gray-100 rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardBody>
              <p className="text-sm text-gray-600 mb-1">Organization ID</p>
              <p className="text-lg font-bold text-foreground">
                {organization.organizationId}
              </p>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <p className="text-sm text-gray-600 mb-1">Email</p>
              <p className="text-lg font-bold text-foreground text-xs">
                {organization.email}
              </p>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <p className="text-sm text-gray-600 mb-1">Total Students</p>
              <p className="text-lg font-bold text-primary">245</p>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <p className="text-sm text-gray-600 mb-1">Status</p>
              <p className="text-lg font-bold text-primary">Active</p>
            </CardBody>
          </Card>
        </div>

        {/* Main Content */}
        <Card>
          <CardBody>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Dashboard
            </h2>
            <p className="text-gray-600 mb-6">
              Welcome to your organization dashboard. Full features will be
              loaded with API integration.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-2">
                <CardBody>
                  <h3 className="font-bold text-foreground mb-3">
                    Today's Consumption
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Food Eaten</span>
                      <span className="font-bold">125</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Food Skipped</span>
                      <span className="font-bold">15</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between">
                      <span className="text-gray-600 font-medium">
                        Efficiency Rate
                      </span>
                      <span className="font-bold text-primary">89.3%</span>
                    </div>
                  </div>
                </CardBody>
              </Card>

              <Card className="border-2">
                <CardBody>
                  <h3 className="font-bold text-foreground mb-3">
                    Financial Summary
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Monthly Revenue</span>
                      <span className="font-bold">₹45,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Per Student Avg</span>
                      <span className="font-bold">₹184</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between">
                      <span className="text-gray-600 font-medium">
                        Collection Rate
                      </span>
                      <span className="font-bold text-primary">95%</span>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <Link href="#menu">
                <Button variant="primary" size="md" className="w-full">
                  Menu Management
                </Button>
              </Link>
              <Link href="#orders">
                <Button variant="primary" size="md" className="w-full">
                  Student Orders
                </Button>
              </Link>
              <Link href="#donations">
                <Button variant="primary" size="md" className="w-full">
                  NGO Donations
                </Button>
              </Link>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
