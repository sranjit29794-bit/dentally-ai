import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import Capabilities from "@/components/home/Capabilities";
import LiveDemo from "@/components/home/LiveDemo";
import HowItWorks from "@/components/home/HowItWorks";
import IntegrationsPreview from "@/components/home/IntegrationsPreview";
import PatientExperience from "@/components/home/PatientExperience";
import AnalyticsPreview from "@/components/home/AnalyticsPreview";
import Security from "@/components/home/Security";
import FinalCTA from "@/components/home/FinalCTA";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Cedarline — The AI front desk for dental practices" },
      {
        name: "description",
        content:
          "Every call answered, every patient followed up, every appointment accounted for. Cedarline is an AI front desk built for dental and orthodontic practices.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <Capabilities />
      <LiveDemo />
      <HowItWorks />
      <IntegrationsPreview />
      <PatientExperience />
      <AnalyticsPreview />
      <Security />
      <FinalCTA />
    </>
  );
}