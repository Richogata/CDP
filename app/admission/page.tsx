import SectionTitle from "@/components/ui/SectionTitle";
import AdmissionTimeline from "@/components/sections/AdmissionTimeline";
import AdmissionForm from "@/components/sections/AdmissionForm";
import SafeImage from "@/components/ui/SafeImage";
import { Suspense } from "react";

export const metadata = {
  title: "Admission",
  description: "Procédure d’admission et inscription au campus de Lomé."
};

export default function AdmissionPage() {
  return (
    <main className="section-space">
      <div className="section-container">
        <SectionTitle
          eyebrow="Admission"
          title="Inscription au campus de Lomé"
          subtitle="L’inscription administrative se fait au campus. Prenez rendez-vous, préparez votre dossier et venez finaliser sur place."
        />
        <div className="grid gap-8 lg:grid-cols-2">
          <AdmissionTimeline />
          <div className="space-y-6">
            <div className="glass overflow-hidden rounded-3xl">
              <SafeImage
                src="/images/admission-flyer.png"
                fallbackSrc="/images/fallback-campus.svg"
                alt="Inscriptions - CDPS Togo"
                width={900}
                height={900}
                className="h-auto w-full object-cover"
              />
            </div>
            <Suspense
              fallback={
                <div className="glass rounded-3xl p-6 md:p-8">
                  <p className="text-sm text-brand-soft">Chargement du formulaire…</p>
                </div>
              }
            >
              <AdmissionForm />
            </Suspense>
          </div>
        </div>
      </div>
    </main>
  );
}
