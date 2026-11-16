import { createFileRoute } from "@tanstack/react-router";
import { ContactSection, SitePage } from "@/components/site-content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Avenza Fashion" },
      { name: "description", content: "Get in touch with the Avenza Fashion team." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SitePage>
      <main>
        <ContactSection />
      </main>
    </SitePage>
  );
}
