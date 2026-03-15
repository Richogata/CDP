import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-night/90">
      <div className="section-container grid gap-8 py-14 md:grid-cols-4">
        <div>
          <h3 className="text-lg font-semibold">Collège de Paris Supérieur Togo</h3>
          <p className="mt-3 text-sm text-brand-soft">Université technologique internationale à Lomé.</p>
        </div>
        <div>
          <h4 className="font-semibold">Contact</h4>
          <p className="mt-3 text-sm text-brand-soft">+228 93 23 64 28</p>
          <p className="text-sm text-brand-soft">563G+HM3, Lomé</p>
          <p className="text-sm text-brand-soft">Ouverture 08:30</p>
        </div>
        <div>
          <h4 className="font-semibold">Programmes</h4>
          <p className="mt-3 text-sm text-brand-soft">Informatique, Marketing, Finance, Management, Logistique</p>
          <p className="text-sm text-brand-soft">Bachelor (Bac +3) & Master / MBA (Bac +5)</p>
        </div>
        <div>
          <h4 className="font-semibold">Navigation</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-brand-soft">
            <Link href="/formations">Formations</Link>
            <Link href="/admission">Admission</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
