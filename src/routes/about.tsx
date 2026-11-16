import { createFileRoute } from "@tanstack/react-router";
import { AboutSection, SitePage } from "@/components/site-content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Avenza — Avenza Fashion" },
      { name: "description", content: "Learn about Avenza Fashion's story and approach to style." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SitePage>
      <main>
        <AboutSection />
      </main>
    </SitePage>
  );
}
