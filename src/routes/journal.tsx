import { createFileRoute } from "@tanstack/react-router";
import { JournalSection, SitePage } from "@/components/site-content";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "The Journal — Avenza Fashion" },
      {
        name: "description",
        content: "Stories, style notes, and behind-the-scenes looks from Avenza Fashion.",
      },
    ],
  }),
  component: JournalPage,
});

function JournalPage() {
  return (
    <SitePage>
      <main>
        <JournalSection />
      </main>
    </SitePage>
  );
}
