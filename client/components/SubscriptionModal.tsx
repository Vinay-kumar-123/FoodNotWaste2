import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Check, CreditCard, AlertCircle } from "lucide-react";

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPlan?: string;
  daysRemaining?: number;
}

const PLANS = [
  {
    name: "7-Day Free Trial",
    price: 0,
    currency: "₹",
    duration: "7 days",
    features: [
      "Full access to all features",
      "No credit card required",
      "Complete menu management",
      "Student order tracking",
      "Basic analytics",
    ],
    highlighted: false,
  },
  {
    name: "Premium Plan - India",
    price: 1500,
    currency: "₹",
    duration: "/month",
    features: [
      "Advanced analytics",
      "AI meal suggestions",
      "Priority support",
      "NGO integration",
      "Predictive analytics",
      "Waste reduction insights",
    ],
    highlighted: true,
  },
  {
    name: "Premium Plan - International",
    price: 25000,
    currency: "₹",
    duration: "/month",
    features: [
      "Advanced analytics",
      "AI meal suggestions",
      "24/7 Priority support",
      "NGO integration",
      "Predictive analytics",
      "Custom integrations",
      "Dedicated account manager",
    ],
    highlighted: false,
  },
];

export default function SubscriptionModal({
  isOpen,
  onClose,
  currentPlan = "7-Day Free Trial",
  daysRemaining = 7,
}: SubscriptionModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>("");
  const [processingPayment, setProcessingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
  });

  const handlePayment = async (planName: string, amount: number) => {
    if (
      !cardDetails.cardNumber ||
      !cardDetails.expiryDate ||
      !cardDetails.cvv
    ) {
      alert("Please fill in all card details");
      return;
    }

    setProcessingPayment(true);

    // Simulate payment processing
    setTimeout(() => {
      setProcessingPayment(false);
      setPaymentSuccess(true);

      // Reset form after 3 seconds
      setTimeout(() => {
        setPaymentSuccess(false);
        onClose();
        setCardDetails({
          cardNumber: "",
          expiryDate: "",
          cvv: "",
          cardholderName: "",
        });
      }, 3000);
    }, 2000);
  };

  if (paymentSuccess) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Payment Successful!
            </h2>
            <p className="text-gray-600 text-center">
              Your subscription has been activated. Welcome to the premium plan!
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold">
            Choose Your Plan
          </DialogTitle>
          <DialogDescription className="text-lg mt-2">
            Current Plan: <strong>{currentPlan}</strong>
            {daysRemaining > 0 && (
              <span className="text-primary ml-2">
                ({daysRemaining} days remaining)
              </span>
            )}
          </DialogDescription>
        </DialogHeader>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-6 py-8">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl border-2 p-6 transition ${
                selectedPlan === plan.name
                  ? "border-primary bg-primary/5"
                  : "border-gray-200 hover:border-gray-300"
              } ${plan.highlighted ? "md:scale-105 relative" : ""}`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-xl font-bold text-foreground mb-2">
                {plan.name}
              </h3>

              <div className="mb-6">
                {plan.price > 0 ? (
                  <>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-foreground">
                        {plan.currency}
                        {plan.price}
                      </span>
                      <span className="text-gray-600">{plan.duration}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-4xl font-bold text-primary mb-1">
                      Free
                    </div>
                    <div className="text-gray-600">{plan.duration}</div>
                  </>
                )}
              </div>

              <div className="mb-6 space-y-3">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setSelectedPlan(plan.name)}
                className={`w-full py-2 px-4 rounded-lg font-medium transition ${
                  selectedPlan === plan.name
                    ? "bg-primary text-primary-foreground"
                    : plan.price === 0
                      ? "bg-gray-100 text-foreground hover:bg-gray-200"
                      : "border-2 border-primary text-primary hover:bg-primary/5"
                }`}
              >
                {plan.price === 0 ? "Current Plan" : "Select"}
              </button>
            </div>
          ))}
        </div>

        {/* Payment Form */}
        {selectedPlan &&
          selectedPlan !== "7-Day Free Trial" &&
          selectedPlan !== currentPlan && (
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h4 className="text-lg font-bold text-foreground mb-4">
                Payment Details
              </h4>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    value={cardDetails.cardholderName}
                    onChange={(e) =>
                      setCardDetails({
                        ...cardDetails,
                        cardholderName: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Card Number
                  </label>
                  <input
                    type="text"
                    value={cardDetails.cardNumber}
                    onChange={(e) =>
                      setCardDetails({
                        ...cardDetails,
                        cardNumber: e.target.value.replace(/\s/g, ""),
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    placeholder="4242 4242 4242 4242"
                    maxLength={19}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      value={cardDetails.expiryDate}
                      onChange={(e) =>
                        setCardDetails({
                          ...cardDetails,
                          expiryDate: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      value={cardDetails.cvv}
                      onChange={(e) =>
                        setCardDetails({
                          ...cardDetails,
                          cvv: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                      placeholder="123"
                      maxLength={3}
                    />
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-900">
                    This is a demo. Use test card: 4242 4242 4242 4242
                  </p>
                </div>

                <button
                  onClick={() => {
                    const plan = PLANS.find((p) => p.name === selectedPlan);
                    if (plan) {
                      handlePayment(plan.name, plan.price);
                    }
                  }}
                  disabled={processingPayment}
                  className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-green-600 transition disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-5 h-5" />
                  {processingPayment
                    ? "Processing..."
                    : `Pay ₹${PLANS.find((p) => p.name === selectedPlan)?.price || 0}`}
                </button>
              </div>
            </div>
          )}

        {/* Action Buttons */}
        {!processingPayment && (
          <div className="flex gap-4 justify-end mt-6">
            <button
              onClick={onClose}
              className="px-6 py-2 text-foreground font-medium hover:bg-gray-100 rounded-lg transition"
            >
              Cancel
            </button>
            {selectedPlan === "7-Day Free Trial" &&
              currentPlan !== "7-Day Free Trial" && (
                <button
                  onClick={onClose}
                  className="px-6 py-2 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-green-600 transition"
                >
                  Keep Current Plan
                </button>
              )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
