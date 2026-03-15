"use client";

import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !headingRef.current) return;

    gsap.fromTo(
      headingRef.current,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.1, ease: "power4.out" }
    );

    gsap.to(containerRef.current, {
      backgroundPositionY: "40%",
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(30,144,255,0.25),transparent_45%)]"
    >
      <div className="section-container grid min-h-[88vh] items-center gap-12 py-16 md:grid-cols-2">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6 inline-flex rounded-full border border-brand-electric/50 px-4 py-2 text-xs uppercase tracking-[0.2em] text-brand-electric"
          >
            Université technologique internationale
          </motion.p>
          <h1 ref={headingRef} className="text-4xl font-semibold leading-tight md:text-7xl">
            Votre avenir commence ici
          </h1>
          <p className="mt-6 max-w-xl text-base text-brand-soft md:text-lg">
            L’inscription administrative se fait au campus de Lomé. Notre équipe vous accompagne sur place pour finaliser votre dossier.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/admission" className="rounded-full bg-brand-electric px-6 py-3 font-semibold text-white shadow-glow">
              Inscription au campus
            </Link>
            <Link href="/contact" className="rounded-full border border-white/20 px-6 py-3 font-semibold">
              Parler à un conseiller
            </Link>
          </div>
        </div>

        <div className="glass grid-bg relative overflow-hidden rounded-3xl p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-brand-electric">Rentrée 2026</p>
          <h3 className="mt-4 text-2xl font-semibold">Bachelor (Bac +3) & Master / MBA (Bac +5)</h3>
          <p className="mt-4 text-sm text-brand-soft">
            Informatique, Digital, Marketing, Management et Ressources Humaines dans une pédagogie orientée projets.
          </p>
          <div className="mt-6 grid gap-3 text-sm">
            <div className="rounded-xl border border-white/10 p-3">Accueil et orientation au campus</div>
            <div className="rounded-xl border border-white/10 p-3">Dépôt de dossier et validation</div>
            <div className="rounded-xl border border-white/10 p-3">Inscription administrative sur place</div>
          </div>
        </div>
      </div>
    </section>
  );
}
