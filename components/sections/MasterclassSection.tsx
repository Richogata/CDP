import SectionTitle from "@/components/ui/SectionTitle";

export default function MasterclassSection() {
  return (
    <section className="section-space">
      <div className="section-container">
        <SectionTitle
          eyebrow="Masterclass"
          title="Sessions premium avec experts internationaux"
          subtitle="Growth, IA, Product, RH digitale: des formats intensifs orientés exécution."
        />
        <div className="grid gap-4 md:grid-cols-3">
          <article className="glass rounded-2xl p-6">
            <h3 className="font-semibold">AI & Big Data Strategy</h3>
            <p className="mt-2 text-sm text-brand-soft">Cas réels d’implémentation IA en entreprise.</p>
          </article>
          <article className="glass rounded-2xl p-6">
            <h3 className="font-semibold">Growth Marketing Lab</h3>
            <p className="mt-2 text-sm text-brand-soft">Frameworks d’acquisition et scaling digital.</p>
          </article>
          <article className="glass rounded-2xl p-6">
            <h3 className="font-semibold">Leadership & Management</h3>
            <p className="mt-2 text-sm text-brand-soft">Pilotage d’équipes multiculturelles et performance.</p>
          </article>
        </div>
      </div>
    </section>
  );
}