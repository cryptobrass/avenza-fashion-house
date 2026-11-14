import { createFileRoute } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import hero from "@/assets/avenza-hero.jpg.asset.json";
import men from "@/assets/men.jpg";
import women from "@/assets/women.jpg";
import arrivals from "@/assets/arrivals.jpg";
import journal from "@/assets/journal.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Avenza Fashion — Style for Her & Him" },
      { name: "description", content: "Avenza Fashion: new arrivals, collections and timeless style for women and men. Based in New York." },
      { property: "og:title", content: "Avenza Fashion — Style for Her & Him" },
      { property: "og:description", content: "New arrivals, collections and timeless style for women and men." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  ["Home", "home", "bg-accent text-accent-foreground"],
  ["New Arrivals", "arrivals", "bg-secondary text-secondary-foreground"],
  ["Collections", "collections", "bg-hot text-hot-foreground"],
  ["Women", "women", "bg-accent text-accent-foreground"],
  ["Men", "men", "bg-secondary text-secondary-foreground"],
  ["The Journal", "journal", "bg-hot text-hot-foreground"],
  ["About Avenza", "about", "bg-accent text-accent-foreground"],
  ["Contact", "contact", "bg-secondary text-secondary-foreground"],
] as const;

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function R({ children, d = 0, className = "" }: { children: ReactNode; d?: number; className?: string }) {
  return <div className={`reveal ${className}`} style={{ transitionDelay: `${d}ms` }}>{children}</div>;
}

const Title = ({ k, t }: { k: string; t: string }) => (
  <R className="mb-10">
    <p className="text-sm font-bold uppercase tracking-[0.3em] text-accent">{k}</p>
    <h2 className="mt-2 font-display text-4xl text-primary md:text-6xl">{t}</h2>
  </R>
);

const products = [
  ["Hudson Trench", "$285", "Women"], ["Brooklyn Overcoat", "$340", "Men"],
  ["Malibu Silk Dress", "$210", "Women"], ["Aspen Knit Crew", "$125", "Men"],
];

function Index() {
  useReveal();
  return (
    <main className="font-sans">
      <section id="home" className="relative min-h-screen overflow-hidden bg-primary">
        <img src={hero.url} alt="Avenza Fashion — discover your style" className="absolute inset-0 h-full w-full object-cover" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-6">
          <div className="rise flex flex-wrap items-center justify-center gap-2 rounded-full bg-primary/85 p-3 shadow-pop backdrop-blur md:gap-3">
            <span className="px-3 font-display text-xl text-secondary">Menu</span>
            {NAV.map(([label, id, cls], i) => (
              <a key={id} href={`#${id}`} style={{ animationDelay: `${150 + i * 80}ms` }}
                className={`rise rounded-full px-4 py-2 text-sm font-extrabold shadow-pop transition hover:-translate-y-1 hover:scale-105 ${cls}`}>
                {label}
              </a>
            ))}
          </div>
          <h1 className="rise mt-6 text-center font-display text-3xl text-secondary drop-shadow-lg md:text-5xl" style={{ animationDelay: "900ms" }}>
            Avenza Fashion
          </h1>
        </div>
      </section>

      <div className="overflow-hidden bg-accent py-4 text-accent-foreground">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-2xl">
          {Array(2).fill(["For Her", "✦", "For Him", "✦", "Made in New York", "✦", "Free US Shipping over $150", "✦"]).flat().map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>

      <section id="arrivals" className="mx-auto max-w-6xl px-4 py-24">
        <Title k="Just landed" t="New Arrivals" />
        <div className="grid gap-8 md:grid-cols-2">
          <R><img src={arrivals} alt="New arrivals flat lay" loading="lazy" width={1024} height={768} className="rounded-3xl shadow-pop" /></R>
          <div className="grid grid-cols-2 gap-4">
            {products.map(([n, p, c], i) => (
              <R key={n} d={i * 120}>
                <div className="h-full rounded-3xl bg-card p-5 shadow-pop transition hover:-translate-y-2">
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold">{c}</span>
                  <h3 className="mt-6 font-display text-2xl text-primary">{n}</h3>
                  <p className="mt-2 font-extrabold text-accent">{p}</p>
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>

      <section id="collections" className="bg-primary py-24 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4">
          <R className="mb-10"><p className="text-sm font-bold uppercase tracking-[0.3em] text-accent">Curated</p><h2 className="mt-2 font-display text-4xl md:text-6xl">Collections</h2></R>
          <div className="grid gap-6 md:grid-cols-3">
            {[["Manhattan Tailoring", "Sharp lines for city days."], ["Pacific Coast", "Linen, silk & sunshine."], ["Rocky Mountain Knits", "Cozy layers, made to last."]].map(([t, d], i) => (
              <R key={t} d={i * 150}>
                <div className="rounded-3xl border border-primary-foreground/20 bg-primary-foreground/5 p-8 transition hover:bg-accent hover:text-accent-foreground">
                  <span className="font-display text-5xl text-secondary">0{i + 1}</span>
                  <h3 className="mt-6 font-display text-3xl">{t}</h3>
                  <p className="mt-2 opacity-80">{d}</p>
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>

      {[["women", "For Her", "Women", women, "Flowing silhouettes, bold color and pieces that move with you — from SoHo brunches to Napa evenings.", "bg-accent text-accent-foreground"],
        ["men", "For Him", "Men", men, "Considered tailoring, honest fabrics and easy confidence — built for Chicago winters and Austin nights.", "bg-secondary text-secondary-foreground"]].map(([id, k, t, img, d, cls], i) => (
        <section key={id as string} id={id as string} className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 md:grid-cols-2">
          <R className={i ? "md:order-2" : ""}><img src={img as string} alt={t as string} loading="lazy" width={768} height={1024} className="rounded-[2rem] shadow-pop" /></R>
          <div>
            <Title k={k as string} t={t as string} />
            <R d={150}><p className="text-lg text-muted-foreground">{d}</p></R>
            <R d={300}><a href="#arrivals" className={`mt-8 inline-block rounded-full px-8 py-3 font-extrabold shadow-pop transition hover:-translate-y-1 ${cls}`}>Shop {t} →</a></R>
          </div>
        </section>
      ))}

      <section id="journal" className="bg-muted py-24">
        <div className="mx-auto max-w-6xl px-4">
          <Title k="Stories" t="The Journal" />
          <div className="grid gap-8 md:grid-cols-3">
            <R className="md:col-span-2"><img src={journal} alt="Couple walking in New York" loading="lazy" width={1024} height={768} className="h-full rounded-3xl object-cover shadow-pop" /></R>
            <div className="space-y-6">
              {[["Fall in Manhattan: 5 Looks We Love", "Oct 28, 2026 · Madison Reed"], ["His & Hers: Dressing as a Duo", "Oct 12, 2026 · Jordan Hayes"], ["Inside Our Brooklyn Atelier", "Sep 30, 2026 · Emily Carter"]].map(([t, m], i) => (
                <R key={t} d={i * 120}><article className="rounded-3xl bg-card p-6 shadow-pop"><p className="text-xs font-bold text-accent">{m}</p><h3 className="mt-2 font-display text-xl text-primary">{t}</h3></article></R>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-4xl px-4 py-24 text-center">
        <Title k="Since 2014" t="About Avenza" />
        <R d={150}><p className="text-lg text-muted-foreground">Founded in New York by Olivia Bennett and Marcus Grant, Avenza Fashion designs confident, wearable clothing for women and men. Every piece is thoughtfully sourced and finished in our Brooklyn studio.</p></R>
        <div className="mt-12 grid grid-cols-3 gap-4">
          {[["12", "US Stores"], ["80K+", "Happy Clients"], ["100%", "Ethical Sourcing"]].map(([n, l], i) => (
            <R key={l} d={i * 120}><div className="rounded-3xl bg-secondary p-6"><p className="font-display text-4xl text-primary">{n}</p><p className="text-sm font-bold">{l}</p></div></R>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-primary py-24 text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2">
          <R>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-accent">Enquiries & Support</p>
            <h2 className="mt-2 font-display text-4xl md:text-6xl">Contact</h2>
            <div className="mt-8 space-y-3 opacity-90">
              <p>Avenza Fashion Flagship<br />245 Fifth Avenue, New York, NY 10016</p>
              <p>West Coast Studio<br />8420 Melrose Ave, Los Angeles, CA 90069</p>
              <p>(212) 555-0187 · hello@avenzafashion.com</p>
              <p>Mon–Sat 10am–8pm · Sun 11am–6pm ET</p>
            </div>
          </R>
          <R d={150}>
            <form onSubmit={(e) => { e.preventDefault(); alert("Thank you! Our team will reply within 24 hours."); e.currentTarget.reset(); }} className="space-y-4 rounded-3xl bg-card p-8 text-card-foreground shadow-pop">
              <input required placeholder="Your name" className="w-full rounded-full border border-input bg-background px-5 py-3" />
              <input required type="email" placeholder="Email address" className="w-full rounded-full border border-input bg-background px-5 py-3" />
              <textarea required rows={4} placeholder="How can we help?" className="w-full rounded-3xl border border-input bg-background px-5 py-3" />
              <button className="w-full rounded-full bg-accent py-3 font-extrabold text-accent-foreground shadow-pop transition hover:-translate-y-1">Send Enquiry</button>
            </form>
          </R>
        </div>
        <p className="mt-20 text-center text-sm opacity-60">© 2026 Avenza Fashion, Inc. · New York, USA</p>
      </section>
    </main>
  );
}
