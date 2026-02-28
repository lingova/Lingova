"use client";

import React from "react";

const LogoTicker = () => {
    const logos = [
        "Cambridge",
        "Sorbonne",
        "Harvard",
        "Oxford",
        "Stanford",
        "MIT",
    ];

    return (
        <div className="w-full bg-white py-8 border-y border-gray-100 overflow-hidden relative">
            {/* Gradient Fade Edges for "Premium Effect" */}
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

            {/* Scrolling Container */}
            <div className="flex w-max animate-scroll hover:[animation-play-state:paused] items-center">
                {/* First Loop */}
                <div className="flex gap-16 px-8 min-w-full justify-around shrink-0">
                    {logos.map((logo, index) => (
                        <span
                            key={`logo-1-${index}`}
                            className="text-2xl md:text-3xl font-display font-medium text-[#555555] opacity-90 hover:opacity-100 transition-opacity cursor-default whitespace-nowrap"
                            style={{
                                textShadow: "0 2px 10px rgba(0,0,0,0.05)", // Subtle shadow for premium feel
                            }}
                        >
                            {logo}
                        </span>
                    ))}
                </div>

                {/* Second Loop for Infinite Effect */}
                <div className="flex gap-16 px-8 min-w-full justify-around shrink-0">
                    {logos.map((logo, index) => (
                        <span
                            key={`logo-2-${index}`}
                            className="text-2xl md:text-3xl font-display font-medium text-[#555555] opacity-90 hover:opacity-100 transition-opacity cursor-default whitespace-nowrap"
                            style={{
                                textShadow: "0 2px 10px rgba(0,0,0,0.05)", // Subtle shadow
                            }}
                        >
                            {logo}
                        </span>
                    ))}
                </div>
            </div>

            {/* Tailwind Config Extension (Add this to your tailwind.config.ts if not present) */}
            <style jsx global>{`
        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-100%);
          }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite; /* Adjust speed here (40s) */
        }
      `}</style>
        </div>
    );
};

export default LogoTicker;
