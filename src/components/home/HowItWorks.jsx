import { Section, SectionHead } from "@/components/site/Bits";
import { Image } from "@/components/ui/image";
import { CLINIC_WAITING } from "@/lib/clinic-images";

const STEPS = [
  {
    n: "01",
    title: "Patient calls the clinic",
    body: "Your existing number rings straight through to the AI front desk, day or night.",
  },
  {
    n: "02",
    title: "AI understands the request",
    body: "It identifies the patient, reads the intent and asks only the questions that matter.",
  },
  {
    n: "03",
    title: "AI completes the task",
    body: "Books, moves or cancels the appointment, answers questions and collects intake details.",
  },
  {
    n: "04",
    title: "Your team receives the result",
    body: "A clean summary, a calendar update and a follow-up task land in the practice dashboard.",
  },
];

export default function HowItWorks() {
  return (
    <Section>
      <SectionHead
        eyebrow="How it works"
        title="Four steps, no hold music."
        description="From the first ring to the finished task, everything happens inside the systems your team already uses."
      />

      <div className="mt-12 overflow-hidden rounded-[28px] border border-evergreen-100 bg-evergreen-50">
        <div className="relative aspect-[16/10] w-full sm:aspect-[21/9]">
          <Image
            src={CLINIC_WAITING}
            alt="Clinic waiting area with an oak bench, sage cushions and daylight through tall windows"
            fittingType="fill"
            focalPointX={0.5}
            focalPointY={0.55}
            className="h-full w-full"
          />
        </div>
      </div>

      <div className="relative mt-14">
        <div className="absolute left-0 right-0 top-[26px] hidden border-t border-dashed border-evergreen-200 lg:block" />
        <div className="grid gap-8 lg:grid-cols-4 lg:gap-6">
          {STEPS.map((step) => (
            <div key={step.n} className="relative">
              <div className="flex items-center gap-3 lg:block">
                <span className="relative z-10 flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full border border-evergreen-200 bg-white font-display text-[14px] font-medium text-evergreen-800">
                  {step.n}
                </span>
                <h3 className="text-[14.5px] font-medium text-evergreen-950 lg:mt-5">{step.title}</h3>
              </div>
              <p className="mt-2 max-w-[260px] text-[12.5px] leading-relaxed text-evergreen-600">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}