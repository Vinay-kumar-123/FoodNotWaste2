import { Link } from "react-router-dom";
import { Leaf, Utensils, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-green-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">
                Food Not Waste
              </span>
            </div>
            <div className="hidden sm:flex gap-4">
              <a
                href="#features"
                className="text-foreground hover:text-primary transition"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-foreground hover:text-primary transition"
              >
                Pricing
              </a>
              <Link
                to="/ngo-dashboard"
                className="text-foreground hover:text-primary transition"
              >
                NGO Portal
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Reduce Food Waste,{" "}
              <span className="text-primary">Transform Communities</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Food Not Waste connects college messes with students to minimize
              food waste through intelligent tracking, AI-powered suggestions,
              and seamless NGO integration. Join thousands of organizations
              fighting food waste today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/student-signup"
                className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-green-600 transition shadow-lg hover:shadow-xl"
              >
                <Users className="w-5 h-5 mr-2" />
                Sign Up as Student
              </Link>
              <Link
                to="/org-signup"
                className="inline-flex items-center justify-center px-8 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-orange-600 transition shadow-lg hover:shadow-xl"
              >
                <Utensils className="w-5 h-5 mr-2" />
                Sign Up as Organization
              </Link>
            </div>
          </div>
          <div className="hidden md:flex items-center justify-center">
            <div className="relative w-full h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl" />
              <div className="absolute inset-4 bg-white rounded-3xl shadow-2xl flex items-center justify-center">
                <div className="text-center">
                  <Leaf className="w-24 h-24 text-primary mx-auto mb-4 opacity-20" />
                  <p className="text-gray-400">
                    Join the movement to reduce food waste
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 md:py-16 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <p className="text-gray-600">Organizations</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">50K+</div>
              <p className="text-gray-600">Students</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">10T+</div>
              <p className="text-gray-600">Food Waste Reduced</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
          Powerful Features for Everyone
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* For Organizations */}
          <div className="bg-white rounded-xl shadow-md p-8 border border-gray-200">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Utensils className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4">
              For Organizations
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Upload and manage daily menus</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Track student orders and preferences</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>View real-time statistics and analytics</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>AI-powered waste reduction insights</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Mark leftover food for NGO donation</span>
              </li>
            </ul>
          </div>

          {/* For Students */}
          <div className="bg-white rounded-xl shadow-md p-8 border border-gray-200">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4">
              For Students
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>View daily mess menus</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Eat or skip dishes easily</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Track your consumption</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Personalized meal suggestions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Secure online payments</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Simple, Transparent Pricing
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Free Trial */}
            <div className="bg-white rounded-xl shadow-md p-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                7-Day Free Trial
              </h3>
              <p className="text-gray-600 mb-6">Perfect for getting started</p>
              <ul className="space-y-3 text-gray-600 mb-8">
                <li className="flex items-center gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Full access to all features</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>No credit card required</span>
                </li>
              </ul>
            </div>

            {/* Subscription */}
            <div className="bg-white rounded-xl shadow-md p-8 border-2 border-primary">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-foreground">
                  Premium Plan
                </h3>
                <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </span>
              </div>
              <p className="text-gray-600 mb-6">Unlock advanced features</p>
              <div className="space-y-4 mb-8">
                <div>
                  <p className="text-3xl font-bold text-foreground">
                    ₹1,500<span className="text-lg text-gray-600">/month</span>
                  </p>
                  <p className="text-sm text-gray-600">India</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">
                    ₹25,000<span className="text-lg text-gray-600">/month</span>
                  </p>
                  <p className="text-sm text-gray-600">Other Countries</p>
                </div>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Advanced analytics</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>AI meal suggestions</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Priority support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of organizations and students working together to
            reduce food waste.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/student-signup"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition"
            >
              Get Started as Student
            </Link>
            <Link
              to="/org-signup"
              className="inline-flex items-center justify-center px-8 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-orange-600 transition"
            >
              Get Started as Organization
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Leaf className="w-5 h-5" />
                </div>
                <span className="font-bold">Food Not Waste</span>
              </div>
              <p className="text-gray-400">
                Reducing food waste, one meal at a time.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#features" className="hover:text-white transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8">
            <p className="text-center text-gray-400">
              © 2024 Food Not Waste. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
