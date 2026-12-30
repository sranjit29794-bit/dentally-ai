import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { CLINIC_TREATMENT_ROOM } from "@/lib/clinic-images";

export default function FinalCTA() {
  return (
    <section className="pb-20 pt-4">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[30px] bg-evergreen-950">
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] lg:block">
            <Image
              src={CLINIC_TREATMENT_ROOM}
              alt="Modern dental treatment room with natural daylight and warm oak cabinetry"
              fittingType="fill"
              focalPointX={0.45}
              focalPointY={0.5}
              className="h-full w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-evergreen-950 via-evergreen-950/45 to-evergreen-950/5" />
          </div>
          <div className="relative max-w-2xl px-6 py-14 sm:px-12 sm:py-16 lg:max-w-[56%]">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-evergreen-400">
              Start the conversation
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white">
              Give your front desk more time for what matters.
            </h2>
            <p className="mt-4 max-w-[480px] text-[14.5px] leading-relaxed text-evergreen-200">
              Discover how intelligent automation can transform the way your practice handles patient communication.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/book-demo"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3.5 text-[13.5px] font-medium text-evergreen-950 transition hover:bg-evergreen-50"
              >
                Book a Demo <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/resources/roi-calculator"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3.5 text-[13.5px] font-medium text-white transition hover:bg-white/10"
              >
                Estimate your return
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}