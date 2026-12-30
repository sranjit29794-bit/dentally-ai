import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { getPost, POSTS } from "@/lib/blog-posts";
import CTABand from "@/components/site/CTABand";

export const Route = createFileRoute("/_site/resources/blog/$slug")({
  head: ({ params }) => {
    const post = getPost(params.slug);
    return {
      meta: [
        { title: post ? `${post.title} — Cedarline` : "Article not found — Cedarline" },
        { name: "description", content: post?.excerpt ?? "Cedarline blog article." },
      ],
    };
  },
  component: BlogArticlePage,
});

function BlogArticlePage() {
  const { slug } = Route.useParams();
  const post = getPost(slug);

  if (!post) {
    return (
      <div className="container-page py-24 text-center">
        <p className="eyebrow">Not found</p>
        <h1 className="display-md mt-3">That article does not exist.</h1>
        <Link
          to="/resources/blog"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-evergreen-900 px-4 py-2.5 text-[12.5px] font-medium text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to the blog
        </Link>
      </div>
    );
  }

  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <article className="container-page max-w-[760px] py-14 sm:py-20">
        <Link
          to="/resources/blog"
          className="inline-flex items-center gap-1.5 text-[12px] font-medium text-evergreen-600 hover:text-evergreen-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All articles
        </Link>
        <p className="mt-8 text-[10.5px] font-medium uppercase tracking-[0.16em] text-evergreen-500">
          {post.category} · {post.readTime} read
        </p>
        <h1 className="mt-3 font-display text-[clamp(2rem,4.2vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-evergreen-950">
          {post.title}
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-evergreen-600">{post.excerpt}</p>
        <div className="mt-8 space-y-5 border-t border-evergreen-100 pt-8">
          {post.body.map((paragraph, i) => (
            <p key={i} className="text-[14.5px] leading-[1.8] text-evergreen-800">
              {paragraph}
            </p>
          ))}
        </div>
        <p className="mt-10 rounded-[16px] bg-evergreen-50/70 px-5 py-4 text-[11.5px] leading-relaxed text-evergreen-600">
          Written by the Cedarline team. Examples reference the product's synthetic demo data, not real patients.
        </p>
      </article>

      <section className="border-t border-evergreen-100 bg-evergreen-50/40 py-14">
        <div className="container-page">
          <p className="eyebrow">Keep reading</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {related.map((r) => (
              <Link
                key={r.slug}
                to="/resources/blog/$slug"
                params={{ slug: r.slug }}
                className="rounded-[20px] border border-evergreen-100 bg-white p-6 transition hover:border-evergreen-200"
              >
                <p className="text-[10px] uppercase tracking-[0.14em] text-evergreen-500">{r.category}</p>
                <h3 className="mt-2 text-[15px] font-medium text-evergreen-950">{r.title}</h3>
                <p className="mt-2 text-[12px] leading-relaxed text-evergreen-600">{r.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}