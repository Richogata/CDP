import SectionTitle from "@/components/ui/SectionTitle";
import ContactForm from "@/components/sections/ContactForm";

export const metadata = {
  title: "Contact",
  description: "Contactez Collège de Paris Supérieur Togo à Lomé."
};

export default function ContactPage() {
  return (
    <main className="section-space">
      <div className="section-container">
        <SectionTitle eyebrow="Contact" title="Parlons de votre inscription" />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6">
              <h3 className="text-xl font-semibold">Campus Lomé</h3>
              <p className="mt-3 text-brand-soft">Adresse: 563G+HM3, Lomé</p>
              <p className="text-brand-soft">Téléphone: +228 93 23 64 28</p>
              <p className="text-brand-soft">Ouverture: 08:30</p>
              <a
                href="https://wa.me/22893236428"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white"
              >
                Contacter sur WhatsApp
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="Carte Lomé"
                src="https://www.google.com/maps?q=563G%2BHM3%2C%20Lom%C3%A9&output=embed"
                className="h-[320px] w-full"
                loading="lazy"
              />
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </main>
  );
}