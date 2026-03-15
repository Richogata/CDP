import Link from "next/link";

export default function CTASection() {
  return (
    <section className="section-space">
      <div className="section-container">
        <div className="rounded-3xl border border-brand-electric/40 bg-gradient-to-r from-brand-electric/20 to-cyan-500/20 p-8 text-center md:p-12">
          <p className="text-xs uppercase tracking-[0.25em] text-brand-soft">Admission 2026</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Inscription au campus</h2>
          <p className="mx-auto mt-4 max-w-2xl text-brand-soft">
            L’inscription administrative se fait au campus de Lomé. Contactez-nous pour fixer un rendez-vous et finaliser votre dossier sur place.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/admission" className="rounded-full bg-brand-electric px-6 py-3 font-semibold text-white">
              Voir la procédure
            </Link>
            <Link href="/contact" className="rounded-full border border-white/20 px-6 py-3 font-semibold">
              Parler à un conseiller
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
