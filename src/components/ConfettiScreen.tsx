"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function ConfettiScreen() {
  useEffect(() => {
    const duration = 1000;
    const end = Date.now() + duration;
    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors: ["#EF4444", "#3B82F6", "#fff"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors: ["#EF4444", "#3B82F6", "#fff"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      <div className="w-[72px] h-[72px] mb-6 rounded-[20px] flex items-center justify-center" style={{ background: "rgba(59,130,246,0.1)" }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="rgba(59,130,246,0.08)"/>
        </svg>
      </div>
      <h2 className="text-2xl font-bold mb-2">Thank you for making the internet safer 🛡️</h2>
      <p className="text-muted text-sm max-w-sm">
        Your report has been filed. Our team will verify it and you&apos;ll earn reward coins once confirmed.
      </p>
    </div>
  );
}
