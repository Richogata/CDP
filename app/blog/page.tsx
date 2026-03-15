import SectionTitle from "@/components/ui/SectionTitle";
import { blogPosts } from "@/lib/data";

export const metadata = {
  title: "Blog",
  description: "Articles et insights du Collège de Paris Supérieur Togo."
};

export default function BlogPage() {
  return (
    <main className="section-space">
      <div className="section-container">
        <SectionTitle eyebrow="Blog" title="Contenus, tendances et événements" />
        <div className="grid gap-5 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.slug} className="glass rounded-2xl p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-brand-electric">{post.date}</p>
              <h2 className="mt-3 text-xl font-semibold">{post.title}</h2>
              <p className="mt-3 text-sm text-brand-soft">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}