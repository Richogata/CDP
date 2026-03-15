import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";
import { blogPosts } from "@/lib/data";

export default function BlogPreview() {
  return (
    <section className="section-space">
      <div className="section-container">
        <SectionTitle eyebrow="Blog" title="Insights, innovation et vie académique" />
        <div className="grid gap-4 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.slug} className="glass rounded-2xl p-6">
              <p className="text-xs text-brand-electric">{post.date}</p>
              <h3 className="mt-2 text-lg font-semibold">{post.title}</h3>
              <p className="mt-2 text-sm text-brand-soft">{post.excerpt}</p>
              <Link href="/blog" className="mt-4 inline-block text-sm text-brand-electric">
                Lire plus
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}