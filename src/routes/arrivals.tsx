import { createFileRoute } from "@tanstack/react-router";
import { ArrivalsSection, SitePage } from "@/components/site-content";

export const Route = createFileRoute("/arrivals")({
  head: () => ({
    meta: [
      { title: "New Arrivals — Avenza Fashion" },
      {
        name: "description",
        content: "Explore the latest Avenza Fashion arrivals for women and men.",
      },
    ],
  }),
  component: ArrivalsPage,
});

function ArrivalsPage() {
  return (
    <SitePage>
      <main>
        <ArrivalsSection />
      </main>
    </SitePage>
  );
}
