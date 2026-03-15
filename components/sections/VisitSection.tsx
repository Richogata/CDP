"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";

export default function VisitSection() {
  return (
    <section className="section-space">
      <div className="section-container">
        <SectionTitle
          eyebrow="Visite d’entreprise"
          title="Comprendre les réalités du terrain"
          subtitle="Rencontres de dirigeants, immersion dans les équipes et projets métiers."
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8"
        >
          <p className="max-w-3xl text-brand-soft">
            Chaque semestre, nos étudiants participent à des visites d’entreprises dans les secteurs tech, finance,
            communication et industrie pour connecter apprentissage académique et enjeux opérationnels.
          </p>
        </motion.div>
      </div>
    </section>
  );
}