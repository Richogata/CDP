import ProgramCard from "@/components/ui/ProgramCard";
import SectionTitle from "@/components/ui/SectionTitle";
import { programs } from "@/lib/data";

export default function ProgramsPreview() {
  return (
    <section className="section-space">
      <div className="section-container">
        <SectionTitle
          eyebrow="Formations"
          title="Parcours professionnalisants orientés digital"
          subtitle="Des curricula conçus avec des experts métier pour répondre aux attentes du marché local et international."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </div>
    </section>
  );
}