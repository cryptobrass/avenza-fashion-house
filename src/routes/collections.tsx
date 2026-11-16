import { createFileRoute } from "@tanstack/react-router";
import { CollectionsSection, SitePage } from "@/components/site-content";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — Avenza Fashion" },
      {
        name: "description",
        content:
          "Explore the Manhattan, Pacific Coast, and Rocky Mountain collections from Avenza Fashion.",
      },
    ],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  return (
    <SitePage>
      <main>
        <CollectionsSection />
      </main>
    </SitePage>
  );
}
