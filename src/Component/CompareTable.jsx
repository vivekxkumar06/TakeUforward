import React from "react";

// ✅ Data (badge field add kiya)
const data = [
  {
    feature: "DSA (Basics to Advanced)",
    tuf: "Yes",
    tufDesc: "Curated list for beginners with practice set",
    tufBadge: "Advantage",
    alpha: "Yes",
    alphaDesc: "Basic coverage",
  },
  {
    feature: "Live Content",
    tuf: "No",
    tufDesc: "Too crowded and chaotic",
    alpha: "Yes",
    alphaDesc: "Available",
  },
  {
    feature: "Recorded Content",
    tuf: "Yes",
    tufDesc: "Broken down to smaller parts to save time",
    tufBadge: "Advantage",
    alpha: "Yes",
    alphaDesc: "Available",
  },
  {
    feature: "DSA (Pattern Wise)",
    tuf: "Yes",
    tufDesc: "Comprehensive patterns",
    tufBadge: "Advantage",
    alpha: "No",
    alphaDesc: "Limited",
  },
  {
    feature: "1000+ Practice Problems",
    tuf: "Yes",
    tufDesc: "Extensive problem bank",
    tufBadge: "Advantage",
    alpha: "No",
    alphaDesc: "Apart from very few",
  },
  {
    feature: "Customised Roadmap",
    tuf: "Yes",
    tufDesc: "Personalized learning path",
    tufBadge: "Advantage",
    alpha: "No",
    alphaDesc: "Generic approach",
  },
  {
    feature: "Course + Platform",
    tuf: "Yes",
    tufDesc: "Integrated experience",
    tufBadge: "Advantage",
    alpha: "No",
    alphaDesc: "Apart from few dead ones",
  },
  {
    feature: "Notes Downloader to Google Docs",
    tuf: "Yes",
    tufDesc: "Seamless integration",
    tufBadge: "Advantage",
    alpha: "No",
    alphaDesc: "Not available",
  },
];

// 🔹 Icon + Badge Component
const StatusWithBadge = ({ value, badge }) => {
  const isYes = value === "Yes";

  return (
    <div className="flex items-center gap-2">
      {/* Icon */}
      <div
        className={`w-5 h-5 flex items-center justify-center rounded-full text-xs font-bold ${
          isYes
            ? "bg-orange-500 text-white"
            : "border border-orange-500 text-orange-500"
        }`}
      >
        {isYes ? "✔" : "✕"}
      </div>

      {/* Text */}
      <span className="font-medium text-sm">{value}</span>

      {/* Badge */}
      {badge && (
        <span className="text-[10px] px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500">
          {badge}
        </span>
      )}
    </div>
  );
};

export default function CompareTable() {
  return (
    <div className="bg-black text-white min-h-screen py-20 px-4 font-bold">
      {/* Heading */}
      <h1 className="text-3xl md:text-6xl font-bold text-center mb-3">
        Compare <span className="text-orange-500">What You Learn</span>
      </h1>

      <p className="text-center text-gray-400 mb-10 text-sm">
        See how TUF AI stands out from other platforms
      </p>

      {/* Table */}
      <div className="max-w-6xl mx-auto rounded-xl overflow-hidden border border-gray-700 overflow-x-auto">
        <div className="min-w-full">
          {/* Header */}
          <div className="grid grid-cols-1 md:grid-cols-3 bg-[#1D1C20] font-semibold text-sm">
            <div className="p-6 border-b border-gray-700 md:border-b-0 md:border-r md:border-gray-700">
              Features
            </div>
            <div className="p-6 border-b border-gray-700 md:border-b-0 md:border-r md:border-gray-700 text-orange-400">
              TUF AI
            </div>
            <div className="p-6">Alpha Platforms</div>
          </div>

          {/* Rows */}
          {data.map((item, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 md:grid-cols-3 ${
                index % 2 === 0 ? "bg-black" : "bg-[#1A1A1D]"
              }`}
            >
              <div className="p-6 border-t border-gray-800 text-sm">
                {item.feature}
              </div>

              <div className="p-6 border-t border-gray-800 md:border-l md:border-gray-800">
                <StatusWithBadge value={item.tuf} badge={item.tufBadge} />
                <p className="text-xs text-gray-400 mt-1">{item.tufDesc}</p>
              </div>

              <div className="p-6 border-t border-gray-800 md:border-l md:border-gray-800">
                <StatusWithBadge value={item.alpha} />
                <p className="text-xs text-gray-400 mt-1">{item.alphaDesc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
