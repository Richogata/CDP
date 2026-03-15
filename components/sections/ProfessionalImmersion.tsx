"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";

const items = [
  "Missions en entreprise dès la première année",
  "Coaching carrière et préparation entretiens",
  "Hackathons, pitch days et projets clients",
  "Réseau de partenaires nationaux et internationaux"
];

export default function ProfessionalImmersion() {
  return (
    <section className="section-space">
      <div className="section-container">
        <SectionTitle eyebrow="Immersion" title="Apprendre en faisant, sur des cas réels" />
        <div className="grid gap-5 md:grid-cols-2">
          {items.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass rounded-2xl p-6"
            >
              <p className="text-lg">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}