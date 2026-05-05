import React from "react";
const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
const testimonials = [
  {
    name: "Kshitij",
    username: "@kshitij",
    text: `“I am genuinely impressed by how every little
detail is so well thought out.

It's so evident that when someone is truly
passionate about what they're building, it
reflects in the product and that's exactly
the case with TUF. 👏”`,
  },
  {
    name: "Suraj Jha",
    username: "@sigmadev234",
    text: (
      <>
        <p className="mb-3">
          “Just had a demo of @takeUforward_ V3 — super impressive!
        </p>

        <ul className="list-disc pl-5 space-y-1 mb-4">
          <li>Feature-rich & intuitive</li>
          <li>Learner-first approach</li>
          <li>Smart personalization</li>
          <li>Real problem-solving focus</li>
        </ul>

        <p>
          A big shoutout to the amazing team — you're building something truly
          impactful. Best of luck”
        </p>
      </>
    ),
  },
  {
    name: "Anmol Gandhi",
    username: "@anmol",
    text: `“Such a crazy 1 stop platform for Interview Preparation. The content quality and structure is amazing!

The personalized roadmap and lifetime access make it even better.

Highly Recommending TUF+ AI for anyone serious about their tech career 🔥”`,
  },
  {
    name: "Ankush Dhaka",
    username: "@ankush",
    text: `TUF+ AI
“What a great demo! Nicely done @striver_79 and team!! 👌

So excited to think about all the devs who would be using this product to prepare themselves for the challenges and skills ahead!

It has a single-pay lifetime access license!! So cool! ❤️

(P.S – Goodbye Leetcode)”`,
  },
  {
    name: "Saurabh Kumar",
    username: "@saurabh",
    text: `“TUF+ AI is a one-of-a-kind platform that's revolutionizing interview prep.
Really amazing what @striver_79 and team have pulled in such a small amount of time. The attention to detail and comprehensive coverage of topics is outstanding.
Definitely the best platform I've seen for technical interview preparation!”`,
  },
  {
    name: "Ravi Kumar",
    username: "@ravi",
    text: `“V3 looks very promising 💯

All the very best @striver_79 and entire @takeUforward_ team.”`,
  },
];

export default function Testimonials() {
  return (
    <div className="bg-[#0d0d0d] text-white py-20 px-6 min-h-screen">
      {/* Heading */}
      <div className="text-center mb-14">
        <h1 className="text-3xl md:text-4xl font-bold">
          What People Are Saying About AI
        </h1>
        <p className="text-gray-400 mt-2 text-sm">
          Real testimonials from our community of successful engineers
        </p>
      </div>

      {/* Grid */}
      <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 max-w-7xl mx-auto place-items-stretch">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-black border border-gray-800 rounded-xl p-6 w-full h-full flex flex-col justify-between relative hover:scale-105 transition duration-300"
          >
            {/* Top Section */}
            <div>
              <span className="text-orange-500 text-xs font-semibold">
                TUF+ AI
              </span>

              <span className="absolute top-3 right-3 text-white cursor-pointer font-bold text-4xl ">
                <TwitterIcon />
              </span>

              {/* Text Handling */}
              {typeof item.text === "string" ? (
                <p className="text-gray-300 text-sm mt-4 leading-relaxed whitespace-pre-line">
                  {item.text}
                </p>
              ) : (
                <div className="text-gray-300 text-sm mt-4 leading-relaxed">
                  {item.text}
                </div>
              )}
            </div>

            {/* Bottom Section */}
            <div>
              <div className="border-t border-gray-800 my-4"></div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center text-sm">
                  {item.name[0]}
                </div>

                <div>
                  <p className="text-sm font-semibold">{item.name}</p>
                  <p className="text-xs text-gray-400">{item.username}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
