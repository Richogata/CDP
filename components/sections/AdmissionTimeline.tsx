"use client";

import { motion } from "framer-motion";

const steps = [
  "1. Prendre rendez-vous au campus",
  "2. Dépôt du dossier et orientation",
  "3. Validation administrative",
  "4. Inscription finale au campus de Lomé"
];

export default function AdmissionTimeline() {
  return (
    <div className="space-y-4">
      {steps.map((step, index) => (
        <motion.div
          key={step}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="glass rounded-2xl p-4"
        >
          <p>{step}</p>
        </motion.div>
      ))}
    </div>
  );
}
