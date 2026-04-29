import { useState } from "react";

const tabs = [
  {
    id: "dsa",
    label: "DSA (Basics to Advanced)",
    title: "DSA (Basics to Advanced)",
    subtitle:
      "Comprehensive DSA course covering from basic to advanced concepts",
    bullets: [
      "150+ structured video lectures",
      "Hand-picked coding questions",
      "Downloadable notes & cheat-sheets",
    ],
    cta: "Explore Syllabus",
    image: "/assets/Dash.png",
  },
  {
    id: "problems",
    label: "Pool of 1000+ Problems",
    title: "Pool of 1000+ Problems",
    subtitle:
      "Practice on a curated set of problems from top product companies",
    bullets: [
      "Problems tagged by topic & difficulty",
      "Company-wise filters (Google, Amazon, etc.)",
      "Solutions with time & space complexity",
    ],
    cta: "Browse Problems",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=700&q=80",
  },
  {
    id: "lifetime",
    label: "Lifetime Validity",
    title: "Lifetime Validity",
    subtitle: "Pay once. Access forever. No renewal headaches.",
    bullets: [
      "Lifetime access to all content",
      "Free updates as syllabus evolves",
      "Access on any device, anytime",
    ],
    cta: "Get Lifetime Access",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=700&q=80",
  },
  {
    id: "roadmap",
    label: "Personalised Roadmap",
    title: "Personalised Roadmap",
    subtitle:
      "A dynamic study plan tailored to your target companies and timeline",
    bullets: [
      "AI-powered schedule generation",
      "Adapts based on your daily progress",
      "Milestone tracking & reminders",
    ],
    cta: "View Roadmap",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=700&q=80",
  },
  {
    id: "core",
    label: "Core Subjects",
    title: "Core Subjects",
    subtitle:
      "Master OS, DBMS, CN, and System Design — must-haves for any interview",
    bullets: [
      "Crisp theory notes + MCQ banks",
      "Interview-focused revision sheets",
      "Mock interviews on core topics",
    ],
    cta: "Explore Subjects",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80",
  },
  {
    id: "oops",
    label: "OOPs Module",
    title: "OOPs Module",
    subtitle:
      "Deep-dive into Object Oriented Programming with real-world design patterns",
    bullets: [
      "All 4 pillars explained with examples",
      "Design pattern implementation in C++/Java",
      "Low-level design interview questions",
    ],
    cta: "Start OOPs",
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=700&q=80",
  },
];

export default function InterviewCracker() {
  const [active, setActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const tab = tabs[active];

  const handleTabSelect = (i) => {
    setActive(i);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-neutral-900 flex flex-col items-center px-4 py-10 md:py-14">
      {/* Heading */}
      <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-white text-center mb-8 leading-tight px-2">
        Everything You Need to{" "}
        <span className="text-orange-500">Crack Interviews</span>
      </h1>

      {/* ── Tab Bar ── */}

      {/* Mobile: dropdown picker */}
      <div className="w-full max-w-5xl md:hidden mb-4">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="w-full flex items-center justify-between bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 text-sm font-semibold text-orange-400"
        >
          <span>{tab.label}</span>
          <span
            className="transition-transform duration-200 text-orange-400 text-lg"
            style={{
              transform: mobileOpen ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
            ▾
          </span>
        </button>

        {mobileOpen && (
          <div className="mt-1 bg-neutral-800 border border-neutral-700 rounded-xl overflow-hidden shadow-xl">
            {tabs.map((t, i) => (
              <button
                key={t.id}
                onClick={() => handleTabSelect(i)}
                className={`w-full text-left px-4 py-3 text-sm font-semibold transition-colors duration-150 border-b border-neutral-700 last:border-0
                  ${
                    active === i
                      ? "bg-orange-500 text-white"
                      : "text-orange-400 hover:bg-neutral-700"
                  }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Desktop: scrollable tab row */}
      <div className="hidden md:block w-full max-w-5xl bg-neutral-800 rounded-xl px-2 py-1.5 mb-6 overflow-x-auto">
        <div className="flex items-center gap-1 min-w-max">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActive(i)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap cursor-pointer transition-all duration-200
                ${
                  active === i
                    ? "bg-orange-500 text-white"
                    : "text-orange-400 hover:text-orange-300 hover:bg-neutral-700"
                }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Card ── */}
      <div
        key={active}
        className="w-full max-w-5xl bg-neutral-950 border border-neutral-800 rounded-2xl flex flex-col md:flex-row items-center gap-8 p-6 sm:p-8 md:p-14"
        style={{ animation: "fadeSlide 0.35s ease" }}
      >
        {/* Left — Content */}
        <div className="flex-1 min-w-0 w-full">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-orange-500 leading-snug mb-3">
            {tab.title}
          </h2>

          <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
            {tab.subtitle}
          </p>

          <ul className="flex flex-col gap-3 mb-8">
            {tab.bullets.map((b, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-gray-300 text-sm md:text-base"
              >
                <span className="text-orange-500 mt-1 text-xs shrink-0">●</span>
                {b}
              </li>
            ))}
          </ul>

          <button className="bg-orange-500 hover:bg-orange-600 active:scale-95 transition-all duration-150 text-white font-bold text-sm px-6 py-3 rounded-lg inline-flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center sm:justify-start">
            {tab.cta}
            <span className="text-base leading-none">›</span>
          </button>
        </div>

        {/* Right — Image (hidden on very small screens, shown sm+) */}
        <div className="flex-1 min-w-0 rounded-xl overflow-hidden shadow-2xl w-full hidden sm:block">
          <img
            src={tab.image}
            alt={tab.title}
            className="w-full h-52 sm:h-64 md:h-80 object-cover block"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        </div>
      </div>

      {/* Mobile dot indicators */}
      <div className="flex md:hidden gap-2 mt-5">
        {tabs.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="rounded-full transition-all duration-200"
            style={{
              width: active === i ? "20px" : "8px",
              height: "8px",
              background: active === i ? "#f97316" : "#525252",
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
