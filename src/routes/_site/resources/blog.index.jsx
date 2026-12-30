import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import CTABand from "@/components/site/CTABand";
import { Section } from "@/components/site/Bits";
import { POSTS, BLOG_CATEGORIES } from "@/lib/blog-posts";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_site/resources/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — Cedarline" },
      { name: "description", content: "Field notes on dental practice operations, patient communication and front desk automation." },
    ],
  }),
  component: BlogPage,
});

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function BlogPage() {
  const [category, setCategory] = useState("All");
  const posts = POSTS.filter((p) => category === "All" || p.category === category);
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <>
      <PageHero
        eyebrow="Resources · Blog"
        title="Notes from the front desk."
        description="Practical writing on patient communication, scheduling and the unglamorous work of running a dental practice well."
      />

      <Section>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {BLOG_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-2 text-[11.5px] font-medium transition",
                category === c
                  ? "border-evergreen-900 bg-evergreen-900 text-white"
                  : "border-evergreen-200 bg-white text-evergreen-700 hover:border-evergreen-300"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        {featured ? (
          <Link
            to="/resources/blog/$slug"
            params={{ slug: featured.slug }}
            className="group mt-8 grid gap-6 overflow-hidden rounded-[24px] border border-evergreen-100 bg-evergreen-50/50 p-6 transition hover:border-evergreen-200 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center"
          >
            <div>
              <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-evergreen-500">
                {featured.category} · {formatDate(featured.date)}
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.5rem,2.8vw,2.1rem)] font-medium leading-[1.14] tracking-[-0.02em] text-evergreen-950">
                {featured.title}
              </h2>
              <p className="mt-3 max-w-[520px] text-[13px] leading-relaxed text-evergreen-600">{featured.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-evergreen-900 transition group-hover:gap-2.5">
                Read the article <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="hidden rounded-[18px] border border-evergreen-100 bg-white p-6 lg:block">
              <p className="text-[10px] uppercase tracking-[0.14em] text-evergreen-400">In this piece</p>
              <p className="mt-3 text-[12px] leading-relaxed text-evergreen-600">
                {featured.body[1] || featured.excerpt}
              </p>
              <p className="mt-4 text-[11px] text-evergreen-400">{featured.readTime} read</p>
            </div>
          </Link>
        ) : null}

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.slug}
              to="/resources/blog/$slug"
              params={{ slug: post.slug }}
              className="group flex flex-col rounded-[20px] border border-evergreen-100 bg-white p-6 transition hover:border-evergreen-200 hover:shadow-soft"
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-evergreen-500">{post.category}</p>
              <h3 className="mt-2.5 text-[15px] font-medium leading-snug text-evergreen-950">{post.title}</h3>
              <p className="mt-2 flex-1 text-[12px] leading-relaxed text-evergreen-600">{post.excerpt}</p>
              <div className="mt-4 flex items-center justify-between text-[11px] text-evergreen-400">
                <span>{formatDate(post.date)}</span>
                <span>{post.readTime} read</span>
              </div>
            </Link>
          ))}
        </div>

        {posts.length === 0 ? (
          <p className="mt-10 rounded-[18px] border border-dashed border-evergreen-200 px-6 py-12 text-center text-[13px] text-evergreen-600">
            No articles in this category yet.
          </p>
        ) : null}
      </Section>

      <CTABand title="See the ideas in the product." description="The blog describes the workflow; the demo shows it running on a practice like yours." />
    </>
  );
}