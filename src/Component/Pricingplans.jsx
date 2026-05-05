import React from "react";

const plans = [
  {
    id: "sprint",
    name: "Sprint Plan",
    desc: "Perfect for beginners starting their coding journey",
    theme: "light",
    badge: null,
    pricing: {
      original: 8999,
      regular: 6599,
      now: 4289,
      discount: "27% OFF",
      validity: "12 Months",
    },
    features: [
      { text: "All features", ok: true },
      { text: "Only DSA, Core & Aptitude", ok: true },
      { text: "AI Doubt Support", ok: false },
      { text: "Biweekly Sessions", ok: false },
      { text: "Code Review", ok: false },
    ],
    btn: "Buy Now @ ₹4289",
  },
  {
    id: "pinnacle",
    name: "Pinnacle Plan",
    desc: "Go all in — with expert support & lifetime access",
    theme: "orange",
    badge: "Most Popular",
    pricing: {
      original: 11999,
      regular: 9120,
      now: 5928,
      discount: "24% OFF",
      validity: "Lifetime",
    },
    features: [
      { text: "All features", ok: true },
      { text: "DSA, Core, Design & Aptitude", ok: true },
      { text: "AI Doubt Support", ok: true },
      { text: "Biweekly Sessions", ok: true },
      { text: "Code Review", ok: true },
    ],
    btn: "Buy Now @ ₹5928",
  },
  {
    id: "enterprise",
    name: "Enterprise Plan",
    desc: "Perfect for a group of people (minimum 30)",
    theme: "light",
    badge: null,
    pricing: null,
    features: [
      { text: "All features of Pinnacle", ok: true },
      { text: "Performance Dashboard", ok: true },
      { text: "Centralized Billing & Licensing", ok: true },
      { text: "Custom Curriculum", ok: true },
      { text: "Exclusive Webinars & Events", ok: true },
      { text: "Batch Enrollment & Role Access", ok: true },
    ],
    btn: "Contact Us",
  },
];

const Check = () => (
  <div className="w-5 h-5 shrink-0 flex items-center justify-center bg-green-500 rounded-full text-white text-xs font-bold">
    ✓
  </div>
);

const Cross = () => (
  <div className="w-5 h-5 shrink-0 flex items-center justify-center bg-red-400 rounded-full text-white text-xs font-bold">
    ✕
  </div>
);

const Card = ({ plan }) => {
  const isOrange = plan.theme === "orange";

  return (
    <div className="relative w-full">
      {/* Badge */}
      {plan.badge && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
          <span className="bg-white px-4 py-1 text-xs rounded-full shadow font-semibold text-orange-500">
            {plan.badge}
          </span>
        </div>
      )}

      <div
        className={`rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col gap-5
          ${isOrange ? "bg-orange-500 lg:scale-105 lg:z-10" : "bg-white"}`}
      >
        {/* Header */}
        <div>
          <h2
            className={`text-xl sm:text-2xl font-bold ${isOrange ? "text-white" : "text-black"}`}
          >
            {plan.name}
          </h2>
          <p
            className={`text-sm mt-1 ${isOrange ? "text-orange-100" : "text-gray-500"}`}
          >
            {plan.desc}
          </p>
        </div>

        {/* Pricing box */}
        {plan.pricing && (
          <div
            className={`${isOrange ? "bg-white" : "bg-orange-50 border border-orange-100"} rounded-xl p-4 relative`}
          >
            <span className="absolute -top-3 right-3 bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
              {plan.pricing.discount}
            </span>
            <p className="text-xs line-through text-gray-400">
              ₹{plan.pricing.original}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">
              ₹{plan.pricing.regular} →{" "}
              <span className="text-xl sm:text-2xl font-bold text-orange-500">
                ₹{plan.pricing.now}
              </span>
            </p>
            <p className="text-xs mt-2 text-gray-600">
              Validity: <b>{plan.pricing.validity}</b>
            </p>
          </div>
        )}

        {/* Features */}
        <div>
          <p
            className={`font-semibold mb-3 text-sm ${isOrange ? "text-white" : "text-black"}`}
          >
            What's included:
          </p>
          <ul className="space-y-2.5">
            {plan.features.map((f, i) => (
              <li key={i} className="flex items-center gap-3 text-sm">
                {f.ok ? <Check /> : <Cross />}
                <span
                  className={
                    f.ok
                      ? isOrange
                        ? "text-white"
                        : "text-black"
                      : "text-gray-400"
                  }
                >
                  {f.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Button */}
        <button
          className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-150 active:scale-95
            ${
              isOrange
                ? "bg-white text-black hover:bg-orange-50"
                : "bg-black text-white hover:bg-neutral-800"
            }`}
        >
          {plan.btn}
        </button>
      </div>
    </div>
  );
};

export default function Pricing() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center py-20 px-4">
      {/* Heading */}
      <div className="text-center mb-12 px-2">
        <h1 className="text-3xl sm:text-4xl font-bold text-white">
          Choose Your <span className="text-orange-500">AI Plan</span>
        </h1>
        <p className="text-gray-400 mt-2 text-sm sm:text-base">
          Select the perfect plan for your coding journey
        </p>
      </div>

      {/* Cards grid:
          mobile  → 1 column stacked
          md      → 2 columns
          lg      → 3 columns side-by-side (center card scaled) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6 w-full max-w-5xl items-end justify-items-center">
        {plans.map((p) => (
          <Card key={p.id} plan={p} />
        ))}
      </div>
    </div>
  );
}
