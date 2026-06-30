"use client";

import { motion } from "framer-motion";

interface Props {
  onStart: () => void;
  onClose: () => void;
}

export default function StartPopup({ onStart, onClose }: Props) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-6"
      style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="bg-surface border border-border rounded-2xl p-8 sm:p-10 max-w-sm w-full text-center"
      >
        <div className="w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center" style={{ background: "rgba(239,68,68,0.1)" }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
        </div>
        <h2 className="text-lg font-bold mb-3 leading-snug">We just require 2 mins of your time</h2>
        <p className="text-muted text-sm leading-relaxed mb-6">
          Fill this form so we can help prevent other students from falling for these scams.
        </p>
        <button
          onClick={onStart}
          className="bg-accent text-white border-none rounded-full px-10 py-3 text-base font-semibold cursor-pointer transition-all hover:bg-accent-hover hover:shadow-[0_0_0_3px_rgba(239,68,68,0.25)]"
        >
          Start
        </button>
      </motion.div>
    </div>
  );
}
