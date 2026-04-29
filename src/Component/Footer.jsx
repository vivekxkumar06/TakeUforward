import { useState } from "react";

const NAV_LINKS = {
  Company: [
    "About Us",
    "Contact Us",
    "Pricing",
    "Privacy Policy",
    "Terms and Conditions",
    "Cancellation / Refund Policy",
  ],
  "Quick Access": [
    "Striver's DSA Sheet",
    "Technical Blogs",
    "CS Subjects",
    "Striver's CP Sheet",
  ],
  "DSA Sheets": [
    "Striver's SDE Sheet",
    "Striver's AZ2 DSA Playlist",
    "SDE Core Sheet",
    "Striver's CP Sheet",
  ],
  "DSA Playlist": [
    "Array Series",
    "Graph Series",
    "DP Series",
    "LinkedList Series",
  ],
};

/* ── Social Icons ─────────────────────────────────────────── */
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const SOCIALS = [
  { icon: <LinkedInIcon />, label: "LinkedIn" },
  { icon: <TwitterIcon />, label: "Twitter" },
  { icon: <InstagramIcon />, label: "Instagram" },
  { icon: <YouTubeIcon />, label: "YouTube" },
];

/* ── TUF Logo mark ────────────────────────────────────────── */
const LogoMark = ({ size = "md" }) => {
  const dim =
    size === "lg"
      ? "w-20 h-20 text-3xl rounded-2xl"
      : "w-14 h-14 text-xl rounded-xl";
  return (
    <div
      className={`${dim} bg-[#1a1a1a] border border-orange-500/30 flex items-center justify-center shadow-lg shadow-orange-900/20 flex-shrink-0`}
    >
      <span
        className="font-black text-orange-500"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        T
      </span>
    </div>
  );
};

/* ── Social Button ────────────────────────────────────────── */
const SocialBtn = ({ icon, label }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href="#"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
      style={{
        background: hovered
          ? "rgba(249,115,22,0.15)"
          : "rgba(255,255,255,0.05)",
        border: `1px solid ${hovered ? "rgba(249,115,22,0.7)" : "rgba(255,255,255,0.12)"}`,
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        color: hovered ? "#f97316" : "#9ca3af",
      }}
    >
      {icon}
    </a>
  );
};

/* ── Footer Link ──────────────────────────────────────────── */
const FooterLink = ({ label }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <li>
      <a
        href="#"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="text-sm transition-colors duration-200"
        style={{ color: hovered ? "#f97316" : "#9ca3af" }}
      >
        {label}
      </a>
    </li>
  );
};

/* ── Top Hero / Brand Section ─────────────────────────────── */
const TopBrand = () => (
  <div className="relative flex flex-col items-center py-20 overflow-hidden">
    {/* Spotlight glow */}
    <div
      className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[280px] pointer-events-none"
      style={{
        background:
          "radial-gradient(ellipse at 50% 0%, rgba(249,115,22,0.22) 0%, rgba(249,115,22,0.07) 45%, transparent 70%)",
      }}
    />

    {/* Vertical beam */}
    <div
      className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 pointer-events-none"
      style={{
        background:
          "linear-gradient(to bottom, transparent, rgba(249,115,22,0.5), transparent)",
      }}
    />

    {/* Logo */}
    <div className="relative z-10 flex flex-col items-center gap-4">
      <div
        className="w-20 h-20 rounded-2xl bg-[#1a1a1a] border border-orange-500/40 flex items-center justify-center"
        style={{
          boxShadow:
            "0 0 32px rgba(249,115,22,0.3), 0 0 80px rgba(249,115,22,0.1)",
        }}
      >
        <span
          className="text-4xl font-black text-orange-500"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          T
        </span>
      </div>

      {/* Wordmark */}
      <p
        className="text-3xl font-bold tracking-wide"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <span className="text-orange-500">take</span>
        <span className="text-white">UForward</span>
      </p>

      {/* Tagline */}
      <p className="text-gray-500 text-sm tracking-widest uppercase">
        Learn · Practice · Excel
      </p>

      {/* Glow divider */}
      <div
        className="w-48 h-px mt-2"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(249,115,22,0.7), transparent)",
        }}
      />
    </div>
  </div>
);

/* ── Main Footer ──────────────────────────────────────────── */
export default function Footer() {
  return (
    <div
      className="min-h-screen flex flex-col justify-end"
      style={{ backgroundColor: "#111111", fontFamily: "'Outfit', sans-serif" }}
    >
      {/* Google Font import via style tag */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;900&display=swap');`}</style>

      {/* Top brand / hero image section */}
      <TopBrand />

      {/* Footer body */}
      <footer
        className="border-t"
        style={{
          borderColor: "rgba(255,255,255,0.06)",
          backgroundColor: "#111111",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10">
          {/* ── Brand column ── */}
          <div className="md:col-span-1 flex flex-col gap-5">
            <LogoMark size="sm" />

            <p className="text-sm text-gray-400 leading-relaxed max-w-[200px]">
              The best place to learn data Structures, algorithms, most asked
              coding interview questions. real interview experiences free of
              cost.
            </p>

            {/* Social row */}
            <div className="flex items-center gap-2 mt-1">
              {SOCIALS.map((s) => (
                <SocialBtn key={s.label} icon={s.icon} label={s.label} />
              ))}
            </div>
          </div>

          {/* ── Nav columns ── */}
          {Object.entries(NAV_LINKS).map(([heading, links]) => (
            <div key={heading} className="flex flex-col gap-4">
              <h4 className="text-orange-500 font-semibold text-sm tracking-wider uppercase">
                {heading}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((l) => (
                  <FooterLink key={l} label={l} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="border-t py-5 px-6 text-center text-xs text-gray-600"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}
        >
          © {new Date().getFullYear()} takeUforward. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
