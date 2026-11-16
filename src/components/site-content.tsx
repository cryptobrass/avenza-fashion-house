import { Link } from "@tanstack/react-router";
import { Menu as MenuIcon, Search as SearchIcon, X } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import arrivals from "@/assets/arrivals.jpg";
import journal from "@/assets/journal.jpg";
import men from "@/assets/men.jpg";
import women from "@/assets/women.jpg";
import { useReveal } from "@/hooks/use-reveal";

const NAV_ITEMS = [
  ["Home", "/"],
  ["New Arrivals", "/arrivals"],
  ["Collections", "/collections"],
  ["Women", "/women"],
  ["Men", "/men"],
  ["The Journal", "/journal"],
  ["About Avenza", "/about"],
  ["Contact", "/contact"],
] as const;

const SEARCH_ITEMS = [
  {
    title: "Home",
    to: "/",
    keywords: "avenza fashion style new york women men free shipping 150",
  },
  {
    title: "New Arrivals",
    to: "/arrivals",
    keywords:
      "hudson trench brooklyn overcoat malibu silk dress aspen knit crew clothing 285 340 210 125",
  },
  {
    title: "Collections",
    to: "/collections",
    keywords: "manhattan tailoring pacific coast linen silk rocky mountain knits layers",
  },
  {
    title: "Women",
    to: "/women",
    keywords: "flowing silhouettes bold color soho brunch napa evenings",
  },
  {
    title: "Men",
    to: "/men",
    keywords: "considered tailoring fabrics chicago winters austin nights",
  },
  {
    title: "The Journal",
    to: "/journal",
    keywords:
      "fall in manhattan looks dressing as a duo brooklyn atelier stories madison reed jordan hayes emily carter october september",
  },
  {
    title: "About Avenza",
    to: "/about",
    keywords:
      "founded new york olivia bennett marcus grant ethical sourcing brooklyn studio stores clients",
  },
  {
    title: "Contact",
    to: "/contact",
    keywords:
      "enquiries support fifth avenue new york west coast studio melrose los angeles phone email 212 555 0187 hello avenzafashion.com",
  },
] as const;

function Reveal({
  children,
  d = 0,
  className = "",
}: {
  children: ReactNode;
  d?: number;
  className?: string;
}) {
  return (
    <div className={`reveal ${className}`} style={{ transitionDelay: `${d}ms` }}>
      {children}
    </div>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="mb-10">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h2 className="mt-2 font-display text-4xl text-primary md:text-6xl">{title}</h2>
    </Reveal>
  );
}

const products = [
  ["Hudson Trench", "$285", "Women"],
  ["Brooklyn Overcoat", "$340", "Men"],
  ["Malibu Silk Dress", "$210", "Women"],
  ["Aspen Knit Crew", "$125", "Men"],
];

export function SiteNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const menuId = useId();
  const searchId = useId();
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const searchResults = normalizedQuery
    ? SEARCH_ITEMS.filter((item) =>
        `${item.title} ${item.keywords}`.toLocaleLowerCase().includes(normalizedQuery),
      )
    : [];
  const renderSearchButton = (className: string) => (
    <button
      type="button"
      aria-label={isSearchOpen ? "Close site search" : "Search the site"}
      aria-expanded={isSearchOpen}
      aria-controls={isSearchOpen ? searchId : undefined}
      onClick={() => {
        setIsOpen(false);
        setIsSearchOpen((open) => !open);
      }}
      className={`inline-flex items-center gap-2 font-display text-base text-primary transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${className}`}
    >
      {isSearchOpen ? (
        <X aria-hidden="true" size={18} />
      ) : (
        <SearchIcon aria-hidden="true" size={18} />
      )}
      <span>{isSearchOpen ? "Close" : "Search"}</span>
    </button>
  );

  return (
    <nav aria-label="Main navigation" className="relative z-20">
      <div className="flex items-center justify-between lg:hidden">
        <button
          type="button"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls={menuId}
          onClick={() => {
            setIsSearchOpen(false);
            setIsOpen((open) => !open);
          }}
          className="inline-flex items-center text-primary transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {isOpen ? <X aria-hidden="true" size={20} /> : <MenuIcon aria-hidden="true" size={20} />}
        </button>
        {renderSearchButton("")}
      </div>
      <div
        id={menuId}
        className={`${isOpen ? "flex" : "hidden"} absolute left-0 top-full z-30 mt-3 w-full flex-col items-start gap-4 rounded-2xl bg-background/95 p-5 shadow-pop backdrop-blur lg:static lg:mt-0 lg:flex lg:w-3/4 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-5 lg:gap-y-3 lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-0`}
      >
        {NAV_ITEMS.map(([label, to], i) => (
          <Link
            key={to}
            to={to}
            onClick={() => setIsOpen(false)}
            style={{ animationDelay: `${150 + i * 80}ms` }}
            className="rise font-display text-base text-primary transition-colors duration-200 hover:text-accent hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {label}
          </Link>
        ))}
        {renderSearchButton("hidden lg:inline-flex")}
      </div>
      {isSearchOpen && (
        <div
          id={searchId}
          role="search"
          aria-label="Search Avenza Fashion"
          className="absolute left-0 top-full z-40 mt-3 w-full max-w-lg rounded-2xl bg-background p-5 shadow-pop"
        >
          <label htmlFor={`${searchId}-input`} className="sr-only">
            Search pages and products
          </label>
          <input
            id={`${searchId}-input`}
            autoFocus
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setIsSearchOpen(false);
                setQuery("");
              }
            }}
            placeholder="Search pages, collections, and products"
            className="w-full rounded-full border border-input bg-card px-5 py-3 text-card-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <div aria-live="polite" className="mt-4">
            {!normalizedQuery ? (
              <p className="text-sm text-muted-foreground">Search the Avenza Fashion site.</p>
            ) : searchResults.length ? (
              <ul className="space-y-2">
                {searchResults.map((result) => (
                  <li key={result.to}>
                    <Link
                      to={result.to}
                      onClick={() => {
                        setIsSearchOpen(false);
                        setQuery("");
                      }}
                      className="block rounded-xl px-4 py-3 text-primary transition-colors hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      {result.title}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">No results found for “{query}”.</p>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export function SitePage({ children }: { children: ReactNode }) {
  useReveal();
  return (
    <div className="min-h-screen font-sans">
      <header className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <SiteNavigation />
        </div>
      </header>
      {children}
      <SiteFooter />
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-primary px-4 py-8 text-center text-sm text-primary-foreground/70">
      © 2026 Avenza Fashion, Inc. · New York, USA
    </footer>
  );
}

export function ArrivalsSection() {
  return (
    <section id="arrivals" className="mx-auto max-w-6xl px-4 py-24">
      <SectionTitle eyebrow="Just landed" title="New Arrivals" />
      <div className="grid gap-8 md:grid-cols-2">
        <Reveal>
          <img
            src={arrivals}
            alt="New arrivals flat lay"
            loading="lazy"
            width={1024}
            height={768}
            className="rounded-3xl shadow-pop"
          />
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          {products.map(([name, price, category], i) => (
            <Reveal key={name} d={i * 120}>
              <div className="h-full rounded-3xl bg-card p-5 shadow-pop transition hover:-translate-y-2">
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold">
                  {category}
                </span>
                <h3 className="mt-6 font-display text-2xl text-primary">{name}</h3>
                <p className="mt-2 font-extrabold text-accent">{price}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CollectionsSection() {
  return (
    <section id="collections" className="bg-primary py-24 text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="mb-10">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-accent">Curated</p>
          <h2 className="mt-2 font-display text-4xl md:text-6xl">Collections</h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["Manhattan Tailoring", "Sharp lines for city days."],
            ["Pacific Coast", "Linen, silk & sunshine."],
            ["Rocky Mountain Knits", "Cozy layers, made to last."],
          ].map(([title, description], i) => (
            <Reveal key={title} d={i * 150}>
              <div className="rounded-3xl border border-primary-foreground/20 bg-primary-foreground/5 p-8 transition hover:bg-accent hover:text-accent-foreground">
                <span className="font-display text-5xl text-secondary">0{i + 1}</span>
                <h3 className="mt-6 font-display text-3xl">{title}</h3>
                <p className="mt-2 opacity-80">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CategorySection({ category }: { category: "women" | "men" }) {
  const details =
    category === "women"
      ? {
          eyebrow: "For Her",
          title: "Women",
          image: women,
          description:
            "Flowing silhouettes, bold color and pieces that move with you — from SoHo brunches to Napa evenings.",
          buttonClass:
            "bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground",
        }
      : {
          eyebrow: "For Him",
          title: "Men",
          image: men,
          description:
            "Considered tailoring, honest fabrics and easy confidence — built for Chicago winters and Austin nights.",
          buttonClass:
            "bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground",
        };

  return (
    <section
      id={category}
      className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 md:grid-cols-2"
    >
      <Reveal className={category === "men" ? "md:order-2" : ""}>
        <img
          src={details.image}
          alt={details.title}
          loading="lazy"
          width={768}
          height={1024}
          className="rounded-[2rem] shadow-pop"
        />
      </Reveal>
      <div>
        <SectionTitle eyebrow={details.eyebrow} title={details.title} />
        <Reveal d={150}>
          <p className="text-lg text-muted-foreground">{details.description}</p>
        </Reveal>
        <Reveal d={300}>
          <Link
            to="/arrivals"
            className={`mt-8 inline-block rounded-full px-8 py-3 font-extrabold shadow-pop transition duration-200 hover:-translate-y-1 ${details.buttonClass}`}
          >
            Shop {details.title} →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function JournalSection() {
  return (
    <section id="journal" className="bg-muted py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="Stories" title="The Journal" />
        <div className="grid gap-8 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <img
              src={journal}
              alt="Couple walking in New York"
              loading="lazy"
              width={1024}
              height={768}
              className="h-full rounded-3xl object-cover shadow-pop"
            />
          </Reveal>
          <div className="space-y-6">
            {[
              ["Fall in Manhattan: 5 Looks We Love", "Oct 28, 2026 · Madison Reed"],
              ["His & Hers: Dressing as a Duo", "Oct 12, 2026 · Jordan Hayes"],
              ["Inside Our Brooklyn Atelier", "Sep 30, 2026 · Emily Carter"],
            ].map(([title, meta], i) => (
              <Reveal key={title} d={i * 120}>
                <article className="rounded-3xl bg-card p-6 shadow-pop">
                  <p className="text-xs font-bold text-accent">{meta}</p>
                  <h3 className="mt-2 font-display text-xl text-primary">{title}</h3>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-4xl px-4 py-24 text-center">
      <SectionTitle eyebrow="Since 2014" title="About Avenza" />
      <Reveal d={150}>
        <p className="text-lg text-muted-foreground">
          Founded in New York by Olivia Bennett and Marcus Grant, Avenza Fashion designs confident,
          wearable clothing for women and men. Every piece is thoughtfully sourced and finished in
          our Brooklyn studio.
        </p>
      </Reveal>
      <div className="mt-12 grid grid-cols-3 gap-4">
        {[
          ["12", "US Stores"],
          ["80K+", "Happy Clients"],
          ["100%", "Ethical Sourcing"],
        ].map(([number, label], i) => (
          <Reveal key={label} d={i * 120}>
            <div className="rounded-3xl bg-secondary p-6">
              <p className="font-display text-4xl text-primary">{number}</p>
              <p className="text-sm font-bold">{label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="bg-primary py-24 text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-accent">
            Enquiries & Support
          </p>
          <h2 className="mt-2 font-display text-4xl md:text-6xl">Contact</h2>
          <div className="mt-8 space-y-3 opacity-90">
            <p>
              Avenza Fashion Flagship
              <br />
              245 Fifth Avenue, New York, NY 10016
            </p>
            <p>
              West Coast Studio
              <br />
              8420 Melrose Ave, Los Angeles, CA 90069
            </p>
            <p>(212) 555-0187 · hello@avenzafashion.com</p>
            <p>Mon–Sat 10am–8pm · Sun 11am–6pm ET</p>
          </div>
        </Reveal>
        <Reveal d={150}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you! Our team will reply within 24 hours.");
              e.currentTarget.reset();
            }}
            className="space-y-4 rounded-3xl bg-card p-8 text-card-foreground shadow-pop"
          >
            <input
              required
              placeholder="Your name"
              className="w-full rounded-full border border-input bg-background px-5 py-3"
            />
            <input
              required
              type="email"
              placeholder="Email address"
              className="w-full rounded-full border border-input bg-background px-5 py-3"
            />
            <textarea
              required
              rows={4}
              placeholder="How can we help?"
              className="w-full rounded-3xl border border-input bg-background px-5 py-3"
            />
            <button className="w-full rounded-full bg-accent py-3 font-extrabold text-accent-foreground shadow-pop transition duration-200 hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground">
              Send Enquiry
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
