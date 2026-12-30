import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone, CalendarCheck, Clock, Sparkles } from "lucide-react";
import { Image } from "@/components/ui/image";
import { CLINIC_RECEPTION } from "@/lib/clinic-images";

const INDICATORS = [
  { icon: Clock, label: "24/7 AI Call Coverage" },
  { icon: CalendarCheck, label: "Intelligent Scheduling" },
  { icon: Sparkles, label: "Automated Patient Follow-ups" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={CLINIC_RECEPTION}
          alt="Modern dental clinic reception with floor-to-ceiling windows, warm oak panelling and indoor plants"
          fittingType="fill"
          focalPointX={0.6}
          focalPointY={0.5}
          className="h-full w-full"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/97 to-white/60 sm:hidden" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-white/95 via-white/72 to-transparent sm:block" />
      <div className="absolute inset-x-0 bottom-0 hidden h-28 bg-gradient-to-t from-white to-transparent sm:block" />

      <div className="container-page relative flex min-h-[580px] flex-col justify-end pb-8 pt-[44vw] sm:min-h-[600px] sm:pb-10 sm:pt-16 lg:min-h-[680px] lg:pb-12 lg:pt-20">
        <div className="grid items-end gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
          <div className="animate-fade-rise max-w-[540px]">
            <span className="pill">
              <span className="h-1.5 w-1.5 rounded-full bg-evergreen-500" />
              AI front desk for dental teams
            </span>
            <h1 className="display-xl mt-5">
              Your dental practice.
              <br />
              Running smarter
              <br />
              <span className="text-evergreen-500">with AI.</span>
            </h1>
            <p className="lede mt-6 max-w-[480px]">
              An intelligent front desk that answers every call, manages patient conversations, automates follow-ups
              and keeps your schedule moving — so your team can focus on patients.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/book-demo"
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-evergreen-900 px-5 py-3.5 text-[13.5px] font-medium text-white transition hover:bg-evergreen-800"
              >
                Book a Demo
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/platform/ai-receptionist"
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-evergreen-200 bg-white px-5 py-3.5 text-[13.5px] font-medium text-evergreen-900 transition hover:border-evergreen-300 hover:bg-evergreen-50"
              >
                Explore Platform
              </Link>
            </div>
            <p className="mt-6 text-[12px] text-evergreen-500">
              Built for general dental, orthodontic and multi-location groups.
            </p>
          </div>

          <div className="relative lg:pb-2">
            <div className="relative overflow-hidden rounded-[22px] border border-white/70 bg-white/85 p-4 shadow-lift backdrop-blur-md">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-evergreen-900 text-white">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[11.5px] font-medium text-evergreen-950">Incoming call · answered in 1 ring</p>
                    <p className="text-[10.5px] text-evergreen-500">Hygiene booking · Northgate Dental</p>
                  </div>
                </div>
                <span className="flex h-6 items-center gap-[2px]">
                  {[6, 12, 8, 16, 10].map((h, i) => (
                    <span
                      key={i}
                      className="wave-bar w-[2px] rounded-full bg-evergreen-400"
                      style={{ height: h, animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </span>
              </div>
            </div>

            <div className="absolute -left-3 -top-5 hidden rounded-[16px] border border-evergreen-100 bg-white px-3.5 py-2.5 shadow-lift sm:block">
              <p className="text-[10px] uppercase tracking-[0.14em] text-evergreen-500">Appointment</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[12px] font-medium text-evergreen-950">
                <CalendarCheck className="h-3.5 w-3.5 text-evergreen-600" /> Thu · 2:15 PM
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-evergreen-100/80 pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          {INDICATORS.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-evergreen-50 text-evergreen-700">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className="text-[12.5px] font-medium text-evergreen-800">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}