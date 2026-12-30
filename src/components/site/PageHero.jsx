import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";

export default function PageHero({ eyebrow, title, description, primary, secondary, image, imageAlt, children }) {
  return (
    <section className="relative overflow-hidden border-b border-evergreen-100/70">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(80%_90%_at_20%_0%,#EFF5EF_0%,#FFFFFF_65%)]" />
      <div className="container-page relative py-14 sm:py-20">
        <div className={image ? "grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]" : "max-w-3xl"}>
          <div>
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1 className="display-xl mt-4 max-w-[720px] text-[clamp(2.3rem,4.8vw,3.6rem)]">{title}</h1>
            {description ? <p className="lede mt-5 max-w-[560px]">{description}</p> : null}
            {(primary || secondary) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {primary ? (
                  <Link
                    to={primary.to}
                    className="inline-flex items-center gap-2 rounded-full bg-evergreen-900 px-5 py-3.5 text-[13.5px] font-medium text-white transition hover:bg-evergreen-800"
                  >
                    {primary.label} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : null}
                {secondary ? (
                  <Link
                    to={secondary.to}
                    className="inline-flex items-center gap-2 rounded-full border border-evergreen-200 bg-white px-5 py-3.5 text-[13.5px] font-medium text-evergreen-900 transition hover:border-evergreen-300 hover:bg-evergreen-50"
                  >
                    {secondary.label}
                  </Link>
                ) : null}
              </div>
            )}
            {children}
          </div>
          {image ? (
            <div className="relative rounded-[30px] border border-evergreen-100 bg-white p-2 shadow-soft">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-evergreen-50">
                <Image
                  src={image}
                  alt={imageAlt || ""}
                  fittingType="fill"
                  focalPointX={0.55}
                  focalPointY={0.5}
                  className="h-full w-full"
                />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}