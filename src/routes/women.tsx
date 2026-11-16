import { createFileRoute } from "@tanstack/react-router";
import { CategorySection, SitePage } from "@/components/site-content";

export const Route = createFileRoute("/women")({
  head: () => ({
    meta: [
      { title: "Women — Avenza Fashion" },
      { name: "description", content: "Discover Avenza Fashion styles for women." },
    ],
  }),
  component: WomenPage,
});

function WomenPage() {
  return (
    <SitePage>
      <main>
        <CategorySection category="women" />
      </main>
    </SitePage>
  );
}
