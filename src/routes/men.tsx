import { createFileRoute } from "@tanstack/react-router";
import { CategorySection, SitePage } from "@/components/site-content";

export const Route = createFileRoute("/men")({
  head: () => ({
    meta: [
      { title: "Men — Avenza Fashion" },
      { name: "description", content: "Discover Avenza Fashion styles for men." },
    ],
  }),
  component: MenPage,
});

function MenPage() {
  return (
    <SitePage>
      <main>
        <CategorySection category="men" />
      </main>
    </SitePage>
  );
}
