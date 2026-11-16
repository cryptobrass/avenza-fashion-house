import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/1_Avenza Fashion.jpg";
import { SiteFooter, SiteNavigation } from "@/components/site-content";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Avenza Fashion — Style for Her & Him" },
      {
        name: "description",
        content:
          "Avenza Fashion: new arrivals, collections and timeless style for women and men. Based in New York.",
      },
      { property: "og:title", content: "Avenza Fashion — Style for Her & Him" },
      {
        property: "og:description",
        content: "New arrivals, collections and timeless style for women and men.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <div className="font-sans">
      <section id="home" className="relative min-h-screen overflow-hidden bg-primary">
        <img
          src={hero}
          alt="Avenza Fashion"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-4 pt-6">
          <SiteNavigation />
          <div className="mt-auto max-w-xl pb-16 pt-12 md:pb-24">
            <h1 className="font-display text-5xl leading-tight text-primary md:text-7xl">
              Avenza Fashion
            </h1>
            <p className="mt-4 max-w-md text-lg text-primary">
              Thoughtful style for wherever the day takes you.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-12 md:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 rounded-3xl bg-secondary p-8 text-center md:flex-row md:px-12 md:text-left">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-accent">New season</p>
            <h2 className="mt-2 font-display text-3xl text-primary md:text-4xl">
              Find your next favorite
            </h2>
          </div>
          <Link
            to="/arrivals"
            className="inline-flex rounded-full bg-primary px-8 py-3 font-extrabold text-primary-foreground shadow-pop transition hover:-translate-y-1 hover:bg-accent hover:text-accent-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Shop New Arrivals
          </Link>
        </div>
      </section>

      <div className="overflow-hidden bg-accent py-4 text-accent-foreground">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-2xl">
          {Array(2)
            .fill([
              "For Her",
              "✦",
              "For Him",
              "✦",
              "Made in New York",
              "✦",
              "Free US Shipping over $150",
              "✦",
            ])
            .flat()
            .map((text, i) => (
              <span key={i}>{text}</span>
            ))}
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
