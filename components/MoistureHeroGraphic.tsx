"use client";

import { motion } from "framer-motion";

export function MoistureHeroGraphic() {
  return (
    <motion.svg
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewBox="0 0 420 260"
      className="h-auto w-full max-w-md"
      fill="none"
    >
      <rect x="0" y="0" width="420" height="260" rx="28" fill="url(#bg)" />
      <path d="M0 170 C90 150 160 200 240 180 C320 160 360 200 420 175 V260 H0Z" fill="#b48156" opacity="0.55" />
      <path d="M0 190 C110 170 170 220 280 195 C340 182 390 220 420 205 V260 H0Z" fill="#8f623e" opacity="0.45" />
      <rect x="165" y="120" width="90" height="70" rx="10" fill="#d0a57f" />
      <path d="M173 125H248V180H173Z" fill="#7a5234" />
      <rect x="206" y="95" width="8" height="40" rx="4" fill="#7fc8f8" />
      <circle cx="210" cy="90" r="12" fill="#38bdf8" opacity="0.8" />
      <path d="M210 62 C195 74 199 88 210 96 C221 88 225 74 210 62Z" fill="#0ea5e9" />
      <ellipse cx="200" cy="85" rx="26" ry="10" fill="#65a30d" transform="rotate(-24 200 85)" />
      <ellipse cx="225" cy="82" rx="26" ry="10" fill="#4d7c0f" transform="rotate(18 225 82)" />
      <circle cx="332" cy="72" r="5" fill="#7fc8f8" />
      <circle cx="348" cy="92" r="3" fill="#7fc8f8" />
      <circle cx="312" cy="100" r="4" fill="#7fc8f8" />
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="420" y2="260" gradientUnits="userSpaceOnUse">
          <stop stopColor="#dff5e5" />
          <stop offset="1" stopColor="#e9f6ff" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}
