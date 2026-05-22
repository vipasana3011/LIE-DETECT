import { createFileRoute } from "@tanstack/react-router";
import { LieDetectorApp } from "@/components/LieDetectorApp";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "TruthScan AI — Neural Lie Detector" },
      { name: "description", content: "Futuristic AI-powered lie detector. Type a confession and let TruthScan AI analyze truth, stress, aura, and emotional honesty in real time." },
      { property: "og:title", content: "TruthScan AI — Neural Lie Detector" },
      { property: "og:description", content: "Cyberpunk AI lie detection. Analyze confessions for truth, stress, and aura." },
    ],
  }),
});

function Index() {
  return <LieDetectorApp />;
}
