"use client";

import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-night"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1.2, delay: 0.9 }}
      style={{ pointerEvents: "none" }}
    >
      <div className="flex flex-col items-center gap-4">
        <motion.div
          className="h-20 w-20 rounded-2xl border border-brand-electric/50 bg-brand-electric/10"
          animate={{ rotate: 360, scale: [1, 1.08, 1] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
        />
        <p className="text-sm uppercase tracking-[0.35em] text-brand-soft">CDPS Togo</p>
      </div>
    </motion.div>
  );
}