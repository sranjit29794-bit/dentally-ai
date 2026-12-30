import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export default function CTABand({
  title = "Give your front desk more time for what matters.",
  description = "Discover how intelligent automation can transform the way your practice handles patient communication.",
  label = "Book a Demo",
  to = "/book-demo",
}) {
  return (
    <section className="pb-20 pt-6">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[28px] bg-evergreen-950 px-6 py-12 sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -right-20 -top-24 h-[320px] w-[320px] rounded-full border border-white/10" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
                {title}
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-evergreen-200">{description}</p>
            </div>
            <Link
              to={to}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3.5 text-[13.5px] font-medium text-evergreen-950 transition hover:bg-evergreen-50"
            >
              {label} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}