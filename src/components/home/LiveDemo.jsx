import { SectionHead, Section } from "@/components/site/Bits";
import CallSimulation from "@/components/demo/CallSimulation";

export default function LiveDemo() {
  return (
    <Section tone="sage">
      <SectionHead
        eyebrow="See it in action"
        title="A patient call, handled end to end."
        description="Press play to watch a new patient inquiry move from hello to a booked appointment — with the summary written for your team."
      />
      <div className="mt-10">
        <CallSimulation />
      </div>
    </Section>
  );
}