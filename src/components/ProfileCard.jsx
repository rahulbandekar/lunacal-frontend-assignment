import React, { useState } from "react";

export default function ProfileCard() {
  const [tab, setTab] = useState(0);

  const tabs = ["About Me", "Experiences", "Recommended"];

  const about = `Hello! I'm Rahul Bandekar, a passionate Frontend Developer with hands-on experience in ReactJS and Tailwind CSS. 
I love building clean, responsive, and interactive user interfaces that deliver great user experiences.
I’ve completed a 4-month internship as a React Developer at EEJAK Technologies Pvt. Ltd., where I worked on an LMS (Learning Management System) dashboard project using ReactJS, Tailwind CSS, and libraries like Material UI and PrimeReact.
Apart from coding, I enjoy learning about design systems, exploring UI animations, and improving performance in web applications. I believe in continuous learning and practical problem-solving.`;

const experiences = `• Frontend Developer Intern — EEJAK Technologies Pvt. Ltd. (Jan 2025 – Apr 2025)
- Developed dashboards for Student, Admin, and Super Admin using ReactJS and Tailwind CSS.
- Implemented charts, calendars, and responsive layouts.
- Built a dynamic text editor with digital certificate generation and signature upload features.

• Full-Stack Developer (Freelance/Projects)
- Worked on multiple personal projects using the MERN stack.
- Integrated payment gateways like Razorpay and Stripe.
- Designed and developed websites such as FitFocus (Fitness Blog), Starthefunkup (Luxury Fashion Store), and Lord Of Bobba (Drink Brand Website).`;


const recommended = `Recommended Resources:
• Clean Code by Robert C. Martin
• The Pragmatic Programmer by Andrew Hunt
• JavaScript: The Good Parts by Douglas Crockford
• YouTube: Thapa Technical — ReactJS Tutorials
• Platform: Frontend Mentor — for UI practice`;


  return (
    <div className="flex items-center justify-center rounded-2xl">
      <div className="relative w-[760px] max-w-full rounded-2xl shadow-[10px_10px_10px_rgba(5,7,10,0.4)]">
        <div className="rounded-2xl bg-[#373E44]  p-5 ">
          <div className="flex items-start gap-4">
            <div className="flex flex-col items-center pt-2 w-12">
              <div className="mb-6 opacity-50">
                <div className="w-8 h-8 rounded-md  flex items-start justify-center ">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    className="size-6 text-white"
                  >
                    <defs>
                      <linearGradient
                        id="questionGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="100%" stopColor="#4A4E54" />
                      </linearGradient>
                    </defs>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                      stroke="url(#questionGradient)"
                    />
                  </svg>
                </div>
                <div className="grid grid-cols-2 gap-1 mt-20">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <div
                      key={index}
                      className="w-3 h-3 bg-gray-500/40 rounded-sm hover:bg-gray-300/60 transition-colors"
                    />
                  ))}
                </div>
              </div>
              <div className="flex-1" />
            </div>
            <div className="flex-1">
              <div className="relative ">
                <div className="relative grid grid-cols-3 gap-3 p-2 bg-[#171717] rounded-3xl transition-all duration-500 hover:shadow-lg">
                  <div
                    className="absolute top-1.5 h-[80%] rounded-2xl bg-gradient-to-b from-gray-100/10 to-gray-100/10 shadow-[0_6px_20px_rgba(0,0,0,0.7)] border border-black/40 transition-all duration-500"
                    style={{
                      left: `calc(${tab} * (100% / 3) + 0.5rem)`,
                      width: "calc(33.333% - 1rem)",
                    }}
                  />

                  {tabs.map((t, i) => (
                    <button
                      key={t}
                      onClick={() => setTab(i)}
                      className={`relative z-10 py-3 px-6 text-sm font-medium rounded-2xl text-left transition-all duration-300 focus:outline-none overflow-hidden group ${
                        tab === i
                          ? "text-white"
                          : "text-gray-400 hover:text-gray-200"
                      }`}
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-r from-black/10 to-[#2b2d2f] opacity-0 group-hover:opacity-100 transition-all duration-400 rounded-xl transform -translate-x-full group-hover:translate-x-0 ${
                          tab === i ? "hidden" : ""
                        }`}
                      />
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-[#373E44]/80 p-2">
                <div className="h-44 overflow-y-auto pr-3 text-gray-300 leading-7 text-sm scrollbar-thin">
                  {tab === 0 && (
                    <div>
                      {about.split("\n\n").map((para, idx) => (
                        <p key={idx} className="mb-3 opacity-90">
                          {para}
                        </p>
                      ))}
                    </div>
                  )}

                  {tab === 1 && (
                    <div>
                      {experiences.split("\n").map((line, idx) => (
                        <p key={idx} className="mb-2 opacity-85 text-gray-300">
                          {line}
                        </p>
                      ))}
                    </div>
                  )}

                  {tab === 2 && (
                    <div>
                      {recommended.split("\n").map((line, idx) => (
                        <p key={idx} className="mb-2 opacity-85 text-gray-300">
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
