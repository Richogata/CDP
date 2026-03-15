import AnimatedCounter from "@/components/ui/AnimatedCounter";
import SectionTitle from "@/components/ui/SectionTitle";
import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section className="section-space">
      <div className="section-container">
        <SectionTitle
          eyebrow="Performance"
          title="Des resultats qui accelerent votre employabilite"
          subtitle="Un ecosysteme academique connecte aux entreprises et aux metiers de demain."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <AnimatedCounter key={item.label} value={item.value} suffix={item.suffix} label={item.label} />
          ))}
        </div>
      </div>
    </section>
  );
}