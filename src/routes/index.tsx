import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bath,
  BedDouble,
  Building2,
  Calculator,
  CalendarCheck2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Handshake,
  Heart,
  Home,
  Key,
  Landmark,
  LineChart,
  Mail,
  Map as MapIcon,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import heroImage from "@/assets/re-hero.jpg";
import p1 from "@/assets/prop-1.jpg";
import p2 from "@/assets/prop-2.jpg";
import p3 from "@/assets/prop-3.jpg";
import p4 from "@/assets/prop-4.jpg";
import p5 from "@/assets/prop-5.jpg";
import p6 from "@/assets/prop-6.jpg";
import c1 from "@/assets/com-1.jpg";
import c2 from "@/assets/com-2.jpg";
import c3 from "@/assets/com-3.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ property: "og:url", content: "/" }],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

// ---------- Reveal on scroll ----------
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, shown };
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${className}`}
    >
      {children}
    </div>
  );
}

function Counter({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const { ref, shown } = useReveal<HTMLSpanElement>();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!shown) return;
    const dur = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{n.toLocaleString()}{suffix}
    </span>
  );
}

// ---------- Nav ----------
const NAV = [
  { label: "Home", href: "#top" },
  { label: "Buy", href: "#listings" },
  { label: "Sell", href: "#services" },
  { label: "Invest", href: "#invest" },
  { label: "Listings", href: "#listings" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/90 backdrop-blur-xl border-b border-border/60" : "bg-transparent"}`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-sm border border-gold/60 bg-navy-deep text-gold text-[12px] font-display italic tracking-wider">
              IR
            </span>
            <span className={`font-display text-[19px] tracking-wider ${scrolled ? "text-navy-deep" : "text-white"}`}>
              IREAF <span className="text-gold">·</span> LLC
            </span>
          </a>
          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => (
              <a
                key={n.label}
                href={n.href}
                className={`px-3.5 py-2 text-[12.5px] uppercase tracking-[0.14em] font-medium transition-colors ${scrolled ? "text-charcoal/80 hover:text-gold" : "text-white/85 hover:text-gold"}`}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+15550147823"
              className={`text-[13px] font-medium ${scrolled ? "text-charcoal/80 hover:text-navy" : "text-white/85 hover:text-white"}`}
            >
              +1 (555) 014-7823
            </a>
            <Button asChild size="sm" className="bg-gold hover:bg-gold/90 text-navy-deep rounded-none px-4 font-semibold uppercase tracking-[0.12em] text-[11.5px]">
              <a href="#contact">Contact Agent</a>
            </Button>
          </div>
          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className={`lg:hidden grid h-10 w-10 place-items-center ${scrolled ? "text-navy-deep" : "text-white"}`}
          >
            <div className="flex flex-col gap-1.5">
              <span className={`h-0.5 w-5 bg-current transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`h-0.5 w-5 bg-current ${open ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-5 bg-current transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
        {open && (
          <div className="lg:hidden pb-4 pt-2 space-y-1 border-t border-border/40 bg-background/95 backdrop-blur-xl -mx-5 px-5">
            {NAV.map((n) => (
              <a
                key={n.label}
                href={n.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-3 text-[13px] uppercase tracking-[0.14em] font-medium text-charcoal hover:bg-secondary"
              >
                {n.label}
              </a>
            ))}
            <Button asChild className="w-full mt-3 bg-gold hover:bg-gold/90 text-navy-deep rounded-none uppercase tracking-[0.12em] text-[11.5px] font-semibold">
              <a href="#contact" onClick={() => setOpen(false)}>Contact Agent</a>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}

// ---------- Hero ----------
function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-navy-deep">
      <img
        src={heroImage}
        alt="Luxury modern home at sunset with a real estate agent welcoming clients"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover object-right"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy-deep/55 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 pt-40 md:pt-52 pb-32">
        <div className="max-w-2xl">
          <Reveal>
            <div className="inline-flex items-center gap-3 text-white/85 text-[11px] uppercase tracking-[0.28em]">
              <span className="h-px w-10 bg-gold" />
              Luxury Real Estate · Est. 2013
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-7 text-white text-[2.6rem] leading-[1.02] sm:text-5xl md:text-6xl lg:text-[4.5rem] font-display font-normal tracking-tight">
              Find your next{" "}
              <em className="italic text-gold not-italic">
                <span className="italic font-normal">home</span>
              </em>{" "}
              or investment property.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-7 text-white/80 text-base md:text-lg max-w-xl leading-relaxed font-light">
              Helping buyers, sellers, and investors discover exceptional properties with expert guidance, deep local market knowledge, and a seamless real estate experience.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-none bg-gold hover:bg-gold/90 text-navy-deep h-13 px-7 text-[12px] uppercase tracking-[0.16em] font-semibold">
                <a href="#listings">
                  <Search className="mr-2 h-4 w-4" /> Search Properties
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-none h-13 px-7 border-white/40 bg-transparent hover:bg-white/10 text-white hover:text-white text-[12px] uppercase tracking-[0.16em] font-semibold">
                <a href="#contact">Schedule a Consultation</a>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Floating quick search */}
      <Reveal delay={400} className="relative">
        <div className="absolute -bottom-16 md:-bottom-14 inset-x-0 z-10 px-5 md:px-8">
          <div className="mx-auto max-w-6xl bg-card border border-border shadow-elevate">
            <QuickSearch />
          </div>
        </div>
      </Reveal>

      <a
        href="#listings"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 hover:text-white flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] hidden md:flex"
      >
        Discover
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}

function QuickSearch() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const el = document.getElementById("listings");
        el?.scrollIntoView({ behavior: "smooth" });
        toast.success("Refining your property search…");
      }}
      className="grid grid-cols-2 md:grid-cols-5 gap-px bg-border"
    >
      <QField label="Location" icon={MapPin}>
        <Input name="location" placeholder="Miami, FL" className="border-0 rounded-none focus-visible:ring-0 h-11 px-0 text-[14.5px]" />
      </QField>
      <QField label="Property Type" icon={Home}>
        <Select name="type" defaultValue="any">
          <SelectTrigger className="border-0 rounded-none focus:ring-0 h-11 px-0 text-[14.5px] shadow-none">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any Type</SelectItem>
            <SelectItem value="single">Single Family</SelectItem>
            <SelectItem value="condo">Condo</SelectItem>
            <SelectItem value="townhouse">Townhouse</SelectItem>
            <SelectItem value="commercial">Commercial</SelectItem>
          </SelectContent>
        </Select>
      </QField>
      <QField label="Price Range" icon={TrendingUp}>
        <Select name="price" defaultValue="any">
          <SelectTrigger className="border-0 rounded-none focus:ring-0 h-11 px-0 text-[14.5px] shadow-none">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any Price</SelectItem>
            <SelectItem value="500-1m">$500K – $1M</SelectItem>
            <SelectItem value="1m-3m">$1M – $3M</SelectItem>
            <SelectItem value="3m-5m">$3M – $5M</SelectItem>
            <SelectItem value="5m+">$5M+</SelectItem>
          </SelectContent>
        </Select>
      </QField>
      <QField label="Beds / Baths" icon={BedDouble}>
        <Select name="beds" defaultValue="any">
          <SelectTrigger className="border-0 rounded-none focus:ring-0 h-11 px-0 text-[14.5px] shadow-none">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any</SelectItem>
            <SelectItem value="2">2+ Beds</SelectItem>
            <SelectItem value="3">3+ Beds</SelectItem>
            <SelectItem value="4">4+ Beds</SelectItem>
            <SelectItem value="5">5+ Beds</SelectItem>
          </SelectContent>
        </Select>
      </QField>
      <button
        type="submit"
        className="bg-navy-deep hover:bg-navy text-white uppercase tracking-[0.18em] text-[11.5px] font-semibold py-4 md:py-0 flex items-center justify-center gap-2 col-span-2 md:col-span-1 transition-colors"
      >
        <Search className="h-4 w-4" /> Find My Property
      </button>
    </form>
  );
}

function QField({ label, icon: Icon, children }: { label: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="bg-card px-5 py-4">
      <div className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
        <Icon className="h-3 w-3 text-gold" strokeWidth={2} /> {label}
      </div>
      <div className="mt-1">{children}</div>
    </div>
  );
}

// ---------- Featured listings ----------
type Prop = {
  id: string;
  image: string;
  price: string;
  title: string;
  location: string;
  beds: number;
  baths: number;
  sqft: string;
  tag: "For Sale" | "For Rent" | "Investment";
  category: "Residential" | "Commercial";
};

const PROPS: Prop[] = [
  { id: "1", image: p1, price: "$4,850,000", title: "Bella Vista Estate", location: "Beverly Hills, CA", beds: 5, baths: 6, sqft: "6,420", tag: "For Sale", category: "Residential" },
  { id: "2", image: p2, price: "$1,895,000", title: "The Oakmont", location: "Westfield, NJ", beds: 4, baths: 4, sqft: "4,180", tag: "For Sale", category: "Residential" },
  { id: "3", image: p3, price: "$12,500 / mo", title: "Skyline Penthouse", location: "Manhattan, NY", beds: 3, baths: 3, sqft: "2,780", tag: "For Rent", category: "Residential" },
  { id: "4", image: p4, price: "$895,000", title: "Maple Grove Craftsman", location: "Portland, OR", beds: 4, baths: 3, sqft: "3,240", tag: "For Sale", category: "Residential" },
  { id: "5", image: p5, price: "$8,200,000", title: "Villa del Mar", location: "Miami Beach, FL", beds: 6, baths: 7, sqft: "8,900", tag: "For Sale", category: "Residential" },
  { id: "6", image: p6, price: "$14,500,000", title: "Meridian Office Tower", location: "Chicago, IL", beds: 0, baths: 0, sqft: "48,000", tag: "Investment", category: "Commercial" },
];

const FILTERS = ["All", "Buy", "Rent", "Investment", "Residential", "Commercial"] as const;
type Filter = typeof FILTERS[number];

function FeaturedListings() {
  const [filter, setFilter] = useState<Filter>("All");
  const [favs, setFavs] = useState<Set<string>>(new Set());

  const list = useMemo(() => {
    return PROPS.filter((p) => {
      if (filter === "All") return true;
      if (filter === "Buy") return p.tag === "For Sale";
      if (filter === "Rent") return p.tag === "For Rent";
      if (filter === "Investment") return p.tag === "Investment";
      if (filter === "Residential") return p.category === "Residential";
      if (filter === "Commercial") return p.category === "Commercial";
      return true;
    });
  }, [filter]);

  const toggleFav = (id: string) => {
    setFavs((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      toast.success(next.has(id) ? "Saved to favorites" : "Removed from favorites");
      return next;
    });
  };

  return (
    <section id="listings" className="pt-32 md:pt-40 pb-24 md:pb-32 bg-background">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <Reveal>
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-gold font-medium">
                <span className="h-px w-10 bg-gold" />
                Featured Listings
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-display text-navy-deep tracking-tight leading-[1.05]">
                Homes that live up to the <em className="italic text-gold">promise</em> of their address.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <a href="#" className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.16em] text-navy-deep hover:text-gold font-medium">
              View all listings <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="flex flex-wrap gap-2 mb-10 border-b border-border pb-6">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-[11.5px] uppercase tracking-[0.18em] px-4 py-2 border transition-colors ${filter === f ? "bg-navy-deep text-white border-navy-deep" : "border-border text-charcoal/70 hover:border-gold hover:text-navy-deep"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={i * 60}>
              <article className="group bg-card border border-border">
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={p.image}
                    alt={p.title}
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-navy-deep/90 backdrop-blur text-white text-[10.5px] uppercase tracking-[0.18em] px-3 py-1.5">
                    {p.tag}
                  </div>
                  <button
                    onClick={() => toggleFav(p.id)}
                    aria-label="Save"
                    className="absolute top-4 right-4 h-9 w-9 grid place-items-center bg-white/95 backdrop-blur hover:bg-white transition-colors"
                  >
                    <Heart className={`h-4 w-4 ${favs.has(p.id) ? "fill-gold text-gold" : "text-navy-deep"}`} strokeWidth={1.6} />
                  </button>
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="text-2xl font-display text-navy-deep tracking-tight">{p.price}</div>
                    <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">MLS-{p.id.padStart(4, "0")}</div>
                  </div>
                  <h3 className="mt-2 text-[17px] font-medium text-charcoal tracking-tight">{p.title}</h3>
                  <div className="mt-1.5 flex items-center gap-1.5 text-[13px] text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-gold" /> {p.location}
                  </div>
                  <div className="mt-5 pt-5 border-t border-border flex items-center gap-5 text-[13px] text-charcoal/80">
                    {p.beds > 0 && (
                      <span className="inline-flex items-center gap-1.5"><BedDouble className="h-4 w-4 text-navy" /> {p.beds} beds</span>
                    )}
                    {p.baths > 0 && (
                      <span className="inline-flex items-center gap-1.5"><Bath className="h-4 w-4 text-navy" /> {p.baths} baths</span>
                    )}
                    <span className="inline-flex items-center gap-1.5"><Ruler className="h-4 w-4 text-navy" /> {p.sqft} sqft</span>
                  </div>
                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.18em] text-navy-deep border-b border-gold pb-1 font-medium hover:text-gold transition-colors"
                  >
                    View Details <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        {list.length === 0 && (
          <div className="text-center py-16 text-muted-foreground text-sm">No listings match this filter yet.</div>
        )}
      </div>
    </section>
  );
}

// ---------- Services ----------
const SERVICES = [
  { icon: Key, title: "Buying a Home", body: "White-glove buyer representation, from your first search to closing day and keys-in-hand." },
  { icon: TrendingUp, title: "Selling Your Property", body: "Editorial marketing, negotiation, and pricing strategy that command top-of-market results." },
  { icon: Landmark, title: "Investment Consulting", body: "Cash-flow analysis, portfolio structuring, and off-market opportunities for serious investors." },
  { icon: Sparkles, title: "First-Time Buyers", body: "Patient guidance through financing, inspections, and the paperwork most agents rush." },
  { icon: Award, title: "Luxury Homes", body: "Discreet representation for estates $2M+, with global reach and local relationships." },
  { icon: Building2, title: "Commercial Real Estate", body: "Office, retail, mixed-use and multifamily — with underwriting we'd stake our own money on." },
  { icon: LineChart, title: "Property Valuations", body: "Comprehensive CMAs and appraisal-grade valuations, delivered inside 72 hours." },
  { icon: MapIcon, title: "Relocation Services", body: "Concierge-level support for buyers moving across cities, states, or continents." },
];

function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <Reveal>
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-gold font-medium">
              <span className="h-px w-10 bg-gold" /> Services <span className="h-px w-10 bg-gold" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-display text-navy-deep tracking-tight leading-[1.05]">
              Every part of the journey, <em className="italic text-gold">handled.</em>
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={(i % 4) * 60}>
                <div className="h-full bg-card p-7 md:p-8 group hover:bg-navy-deep transition-colors duration-500">
                  <div className="h-12 w-12 grid place-items-center border border-gold/50 group-hover:border-gold group-hover:bg-gold transition-colors">
                    <Icon className="h-5 w-5 text-gold group-hover:text-navy-deep transition-colors" strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-6 text-lg font-medium text-navy-deep group-hover:text-white transition-colors tracking-tight">{s.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground group-hover:text-white/70 transition-colors">{s.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------- Why Choose ----------
const REASONS = [
  { icon: MapPin, title: "Local Market Experts", body: "Deep neighborhood knowledge, priced-per-block. We know what a home should trade for before the CMA prints." },
  { icon: Handshake, title: "Personalized Service", body: "A named senior agent leads every engagement — not a rotating cast of assistants." },
  { icon: ShieldCheck, title: "Trusted Negotiators", body: "We've negotiated $1.2B+ in transactions. We leave money on the table only when it's yours." },
  { icon: TrendingUp, title: "Investment-Focused", body: "Yield, appreciation, and tax structuring baked into every recommendation — not an afterthought." },
  { icon: MessageCircle, title: "Transparent Communication", body: "Real numbers, real timelines, and honest conversations — even when they're uncomfortable." },
  { icon: Users, title: "End-to-End Support", body: "Financing, inspections, contractors, moving — one call, and it's handled." },
];

function WhyChoose() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-14 lg:gap-20 items-start">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-gold font-medium">
                <span className="h-px w-10 bg-gold" /> Why IREAF
              </div>
              <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-display text-navy-deep tracking-tight leading-[1.02]">
                A boutique real estate house, held to a <em className="italic text-gold">global standard.</em>
              </h2>
              <p className="mt-6 text-muted-foreground text-base md:text-lg max-w-md font-light leading-relaxed">
                We're small on purpose — senior agents, deep client relationships, and the discretion this business requires.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-6 max-w-md">
                <Stat n={12} s="+" label="Years" />
                <Stat n={1200} s="+" label="Homes Closed" />
                <Stat n={98} s="%" label="Referral Rate" />
              </div>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-px bg-border border border-border">
            {REASONS.map((r, i) => {
              const Icon = r.icon;
              return (
                <Reveal key={r.title} delay={i * 60}>
                  <div className="bg-card p-7 h-full">
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-gold" strokeWidth={1.7} />
                      <h3 className="text-[16px] font-medium text-navy-deep tracking-tight">{r.title}</h3>
                    </div>
                    <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">{r.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, s, label }: { n: number; s?: string; label: string }) {
  return (
    <div>
      <div className="text-3xl md:text-4xl font-display text-navy-deep tracking-tight">
        <Counter to={n} suffix={s} />
      </div>
      <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

// ---------- Communities ----------
const COMMUNITIES = [
  { image: c1, name: "Coral Ridge Estates", city: "Fort Lauderdale, FL", listings: 24, median: "$2.4M", note: "Waterfront estates & yacht access" },
  { image: c2, name: "Downtown Waterfront", city: "Chicago, IL", listings: 41, median: "$1.1M", note: "Luxury high-rises & river views" },
  { image: c3, name: "Historic Brownstones", city: "Brooklyn, NY", listings: 18, median: "$3.8M", note: "Landmark townhomes on tree-lined streets" },
];

function Communities() {
  return (
    <section id="invest" className="py-24 md:py-32 bg-charcoal text-white/85 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <Reveal>
              <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-gold font-medium">
                <span className="h-px w-10 bg-gold" /> Featured Communities
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-display text-white tracking-tight leading-[1.05]">
                Neighborhoods we know like the back of our <em className="italic text-gold">hand.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <a href="#" className="text-[12px] uppercase tracking-[0.18em] text-white/70 hover:text-gold inline-flex items-center gap-1.5">
              Browse all areas <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {COMMUNITIES.map((c, i) => (
            <Reveal key={c.name} delay={i * 90}>
              <a href="#contact" className="group relative block aspect-[4/5] overflow-hidden">
                <img
                  src={c.image}
                  alt={c.name}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-gold">{c.city}</div>
                  <h3 className="mt-2 text-2xl md:text-3xl font-display text-white tracking-tight">{c.name}</h3>
                  <p className="mt-2 text-[13.5px] text-white/70">{c.note}</p>
                  <div className="mt-5 flex items-center justify-between text-[12px] pt-4 border-t border-white/15">
                    <span className="text-white/60 uppercase tracking-[0.14em]">{c.listings} listings</span>
                    <span className="font-display text-lg text-white">{c.median} median</span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Results band ----------
function Results() {
  const stats = [
    { n: 1200, s: "+", label: "Homes Closed" },
    { n: 1.2, s: "B+", label: "Volume Transacted", isBillion: true },
    { n: 98, s: "%", label: "Client Referrals" },
    { n: 22, s: "d", label: "Avg. Days on Market" },
  ];
  return (
    <section className="py-20 md:py-24 bg-navy-deep text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05]" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
        backgroundSize: "32px 32px",
      }} />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8">
          {stats.map((st, i) => (
            <Reveal key={st.label} delay={i * 80}>
              <div className="text-center md:text-left border-l border-gold/60 pl-6">
                <div className="text-4xl md:text-5xl lg:text-6xl font-display tracking-tight">
                  {st.isBillion ? <><span className="tabular-nums">$</span><Counter to={12} /><span>00M+</span></> : <Counter to={st.n} suffix={st.s} />}
                </div>
                <div className="mt-3 text-white/60 text-[11px] uppercase tracking-[0.22em]">{st.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Testimonials carousel ----------
const TESTIMONIALS = [
  { quote: "IREAF sold our home for $180K over asking in 11 days. Their marketing was more polished than what we've seen from firms three times their size.", name: "Elena & Marc Bergstrom", role: "Sellers · Beverly Hills", type: "Seller" },
  { quote: "As a first-time buyer, I was overwhelmed. My agent walked me through every document, every negotiation, and never once rushed me. I trust them completely.", name: "Jordan Reyes", role: "First-time Buyer · Portland", type: "Buyer" },
  { quote: "We've closed four investment properties with IREAF in three years. Their underwriting is rigorous and their off-market pipeline is genuinely differentiated.", name: "Priya Anand", role: "Investor · New York", type: "Investor" },
  { quote: "Relocating from London to Miami sounded impossible until IREAF handled everything — school tours, contractors, even our furniture shipment. Concierge-level.", name: "James & Sophie Whitfield", role: "Relocation Buyers · Miami", type: "Buyer" },
];

function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];
  const go = (d: number) => setI((prev) => (prev + d + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="text-center">
          <Reveal>
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-gold font-medium">
              <span className="h-px w-10 bg-gold" /> Testimonials <span className="h-px w-10 bg-gold" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-4xl md:text-5xl font-display text-navy-deep tracking-tight leading-[1.05]">
              Clients who came for a home, and stayed for the <em className="italic text-gold">relationship.</em>
            </h2>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mt-14 relative border-y border-border py-12 md:py-16 text-center">
            <div className="flex justify-center gap-1 text-gold mb-6">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote key={i} className="fade-up text-2xl md:text-3xl font-display text-navy-deep leading-snug max-w-3xl mx-auto tracking-tight">
              "{t.quote}"
            </blockquote>
            <figcaption className="mt-8 text-[12.5px] uppercase tracking-[0.2em] text-charcoal/70">
              <span className="text-navy-deep font-semibold">{t.name}</span>
              <span className="mx-2 text-gold">·</span>
              <span>{t.role}</span>
            </figcaption>

            <div className="mt-10 flex items-center justify-center gap-4">
              <button onClick={() => go(-1)} aria-label="Previous" className="h-10 w-10 grid place-items-center border border-border hover:border-gold hover:text-gold text-navy-deep transition-colors">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex gap-1.5">
                {TESTIMONIALS.map((_, k) => (
                  <button
                    key={k}
                    onClick={() => setI(k)}
                    aria-label={`Slide ${k + 1}`}
                    className={`h-1.5 transition-all ${k === i ? "w-8 bg-gold" : "w-1.5 bg-border"}`}
                  />
                ))}
              </div>
              <button onClick={() => go(1)} aria-label="Next" className="h-10 w-10 grid place-items-center border border-border hover:border-gold hover:text-gold text-navy-deep transition-colors">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ---------- Mortgage calculator + Map ----------
function CalcAndMap() {
  const [price, setPrice] = useState(850000);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);

  const monthly = useMemo(() => {
    const loan = price * (1 - down / 100);
    const r = rate / 100 / 12;
    const n = term * 12;
    if (r === 0) return loan / n;
    return (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }, [price, down, rate, term]);

  return (
    <section className="py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-stretch">
          <Reveal>
            <div className="bg-card border border-border p-8 md:p-10 h-full">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-gold font-medium">
                <Calculator className="h-4 w-4" /> Mortgage Calculator
              </div>
              <h3 className="mt-4 text-3xl md:text-4xl font-display text-navy-deep tracking-tight leading-tight">
                Estimate your monthly <em className="italic text-gold">payment.</em>
              </h3>

              <div className="mt-8 space-y-6">
                <Slider label="Home Price" value={price} min={200000} max={10000000} step={25000} format={(v) => `$${(v).toLocaleString()}`} onChange={setPrice} />
                <Slider label="Down Payment" value={down} min={5} max={50} step={1} format={(v) => `${v}%`} onChange={setDown} />
                <Slider label="Interest Rate" value={rate} min={2} max={10} step={0.1} format={(v) => `${v.toFixed(1)}%`} onChange={setRate} />
                <div>
                  <Label className="text-[11.5px] uppercase tracking-[0.14em] text-charcoal/70">Loan Term</Label>
                  <div className="mt-2 flex gap-2">
                    {[15, 20, 30].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTerm(t)}
                        className={`flex-1 py-2.5 text-[12px] uppercase tracking-[0.14em] border transition-colors ${term === t ? "bg-navy-deep text-white border-navy-deep" : "border-border text-charcoal hover:border-gold"}`}
                      >
                        {t} years
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border flex items-end justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Estimated Monthly</div>
                  <div className="mt-1 text-4xl md:text-5xl font-display text-navy-deep tracking-tight">
                    ${monthly.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </div>
                </div>
                <div className="text-[11px] text-muted-foreground text-right max-w-[10rem] leading-snug">
                  Principal & interest only. Taxes & insurance vary.
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="bg-card border border-border overflow-hidden h-full flex flex-col">
              <div className="p-8 md:p-10 pb-6">
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-gold font-medium">
                  <MapIcon className="h-4 w-4" /> Interactive Map Search
                </div>
                <h3 className="mt-4 text-3xl md:text-4xl font-display text-navy-deep tracking-tight leading-tight">
                  Explore listings across every <em className="italic text-gold">market</em> we serve.
                </h3>
                <p className="mt-4 text-muted-foreground text-[14.5px] leading-relaxed">
                  From Miami waterfront to Manhattan penthouses — search by neighborhood, school district, or investment yield.
                </p>
              </div>
              <div className="mt-auto aspect-[16/10] lg:aspect-auto lg:flex-1 min-h-[300px]">
                <iframe
                  title="IREAF LLC office location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.128!2d-74.00594!3d40.71277!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjAiTiA3NMKwMDAnMjEuNCJX!5e0!3m2!1sen!2sus!4v1700000000000"
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="border-0 block"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Slider({ label, value, min, max, step, format, onChange }: {
  label: string; value: number; min: number; max: number; step: number; format: (v: number) => string; onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <Label className="text-[11.5px] uppercase tracking-[0.14em] text-charcoal/70">{label}</Label>
        <span className="text-[14px] font-medium text-navy-deep tabular-nums">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full h-1 bg-border appearance-none accent-gold cursor-pointer"
      />
    </div>
  );
}

// ---------- FAQ ----------
const FAQ = [
  { q: "How do I know if it's the right time to buy or sell?", a: "We publish live market briefings for every neighborhood we cover. Book a 20-minute consultation and we'll show you exactly where your price band is trending — no obligation." },
  { q: "What are your commission rates?", a: "Standard listing commissions range from 4–6% depending on the market, marketing scope, and price point. We're transparent about every dollar upfront." },
  { q: "Do you work with investors who don't live locally?", a: "Yes — a meaningful share of our investor clients are out-of-state or international. We handle sourcing, underwriting, inspections, and property management referrals end-to-end." },
  { q: "How is IREAF different from a large national brokerage?", a: "You get a senior agent as your primary point of contact for the entire transaction — not a junior assistant handed the file after signing. Our reach is global; our service is boutique." },
  { q: "Can you help with financing recommendations?", a: "We work with a vetted network of mortgage brokers and private lenders. We'll introduce you to the right one based on your situation and never take a referral fee." },
  { q: "Do you handle commercial and mixed-use properties?", a: "Yes. Our commercial team specializes in office, retail, multifamily 5+ units, and mixed-use investments up to $50M+." },
];

function Faq() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <div className="text-center">
          <Reveal>
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-gold font-medium">
              <span className="h-px w-10 bg-gold" /> FAQ <span className="h-px w-10 bg-gold" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-4xl md:text-5xl font-display text-navy-deep tracking-tight leading-[1.05]">
              Questions, <em className="italic text-gold">answered.</em>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <Accordion type="single" collapsible className="mt-12">
            {FAQ.map((f, i) => (
              <AccordionItem key={i} value={`i${i}`} className="border-b border-border">
                <AccordionTrigger className="text-left text-[16px] md:text-[17px] font-medium text-navy-deep hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-[14.5px] leading-relaxed pb-6">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

// ---------- Lead form ----------
function LeadForm() {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    if (!name || name.length > 100 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setLoading(false);
      toast.error("Please provide a valid name and email.");
      return;
    }
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Your agent will be in touch", {
      description: "A senior IREAF advisor will reach out within one business day.",
    });
    (e.target as HTMLFormElement).reset();
    setLoading(false);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid lg:grid-cols-[1fr_1.15fr] gap-14 lg:gap-20 items-start">
          <Reveal>
            <div>
              <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-gold font-medium">
                <span className="h-px w-10 bg-gold" /> Contact
              </div>
              <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-display text-navy-deep tracking-tight leading-[1.02]">
                Let's talk about your <em className="italic text-gold">next move.</em>
              </h2>
              <p className="mt-6 text-muted-foreground text-base md:text-lg max-w-md font-light leading-relaxed">
                Tell us a little about what you're looking for. A senior IREAF agent will follow up personally within one business day.
              </p>

              <div className="mt-10 space-y-5">
                {[
                  { icon: Phone, label: "Direct line", value: "+1 (555) 014-7823" },
                  { icon: Mail, label: "Email", value: "hello@ireaf.com" },
                  { icon: MapPin, label: "Office", value: "1200 Market Street, Suite 1400, New York, NY" },
                  { icon: CalendarCheck2, label: "Availability", value: "Mon–Sat · 9am – 8pm ET" },
                ].map((c) => {
                  const Icon = c.icon;
                  return (
                    <div key={c.label} className="flex items-start gap-4">
                      <div className="grid h-10 w-10 shrink-0 place-items-center border border-gold/50 text-gold">
                        <Icon className="h-4 w-4" strokeWidth={1.7} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{c.label}</div>
                        <div className="text-[14.5px] font-medium text-navy-deep mt-0.5">{c.value}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={onSubmit} className="bg-card border border-border p-7 md:p-10 shadow-elevate">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Full Name" required>
                  <Input name="name" required maxLength={100} placeholder="Jane Cooper" className="h-11 rounded-none border-border" />
                </Field>
                <Field label="Email" required>
                  <Input name="email" type="email" required maxLength={255} placeholder="jane@email.com" className="h-11 rounded-none border-border" />
                </Field>
                <Field label="Phone">
                  <Input name="phone" type="tel" maxLength={40} placeholder="+1 (555) 000-0000" className="h-11 rounded-none border-border" />
                </Field>
                <Field label="Buying or Selling?" required>
                  <Select name="intent" required>
                    <SelectTrigger className="h-11 rounded-none"><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="buy">Buying</SelectItem>
                      <SelectItem value="sell">Selling</SelectItem>
                      <SelectItem value="invest">Investing</SelectItem>
                      <SelectItem value="both">Buying & Selling</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Budget">
                  <Select name="budget">
                    <SelectTrigger className="h-11 rounded-none"><SelectValue placeholder="Select range" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="500-1m">$500K – $1M</SelectItem>
                      <SelectItem value="1m-3m">$1M – $3M</SelectItem>
                      <SelectItem value="3m-5m">$3M – $5M</SelectItem>
                      <SelectItem value="5m-10m">$5M – $10M</SelectItem>
                      <SelectItem value="10m+">$10M+</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Preferred Area">
                  <Input name="area" maxLength={120} placeholder="Miami, NYC, LA…" className="h-11 rounded-none border-border" />
                </Field>
              </div>
              <div className="mt-5">
                <Field label="Message">
                  <Textarea name="message" maxLength={2000} rows={5} placeholder="Tell us about the property or investment you have in mind…" className="rounded-none border-border" />
                </Field>
              </div>
              <Button
                type="submit"
                size="lg"
                disabled={loading}
                className="mt-7 w-full h-13 rounded-none bg-navy-deep hover:bg-navy text-white text-[12px] uppercase tracking-[0.18em] font-semibold"
              >
                {loading ? "Sending…" : (<>Speak With an Agent <ArrowRight className="ml-2 h-4 w-4" /></>)}
              </Button>
              <div className="mt-4 flex items-center gap-2 text-[12px] text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-gold" />
                Your information is confidential. We never share client data with third parties.
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-[11.5px] uppercase tracking-[0.14em] text-charcoal/70 font-medium">
        {label} {required && <span className="text-gold">*</span>}
      </Label>
      {children}
    </div>
  );
}

// ---------- Blog ----------
const POSTS = [
  { tag: "Market Update", title: "Miami luxury inventory ticks up — what buyers should do this quarter", read: "6 min read" },
  { tag: "Buyer Guide", title: "The 9 hidden costs first-time buyers wish they'd known about", read: "8 min read" },
  { tag: "Investment", title: "Cap rates are shifting in the Sunbelt — where opportunity remains", read: "5 min read" },
];

function Blog() {
  return (
    <section className="py-24 md:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-gold font-medium">
                <span className="h-px w-10 bg-gold" /> Journal
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-display text-navy-deep tracking-tight leading-[1.05] max-w-2xl">
                Local market intelligence, <em className="italic text-gold">delivered weekly.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <a href="#" className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.16em] text-navy-deep hover:text-gold font-medium">
              All articles <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {POSTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <a href="#" className="group block bg-card border border-border overflow-hidden">
                <div className="aspect-[16/10] bg-navy-deep relative overflow-hidden">
                  <div className="absolute inset-0 opacity-30" style={{
                    backgroundImage: "radial-gradient(circle at 30% 40%, rgba(200,160,80,0.35), transparent 60%)",
                  }} />
                  <div className="absolute top-4 left-4 text-[10.5px] uppercase tracking-[0.18em] text-gold border border-gold/50 px-2.5 py-1">
                    {p.tag}
                  </div>
                  <Compass className="absolute bottom-5 right-5 h-10 w-10 text-white/25" strokeWidth={1.2} />
                </div>
                <div className="p-6">
                  <h3 className="text-[17px] font-medium leading-snug tracking-tight text-navy-deep group-hover:text-gold transition-colors">
                    {p.title}
                  </h3>
                  <div className="mt-4 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{p.read}</div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Footer ----------
function Footer() {
  return (
    <footer className="bg-navy-deep text-white/70 pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center border border-gold/60 bg-navy-deep text-gold text-[12px] font-display italic tracking-wider">IR</span>
              <span className="text-white font-display text-[19px] tracking-wider">IREAF <span className="text-gold">·</span> LLC</span>
            </div>
            <p className="mt-6 text-[14px] leading-relaxed max-w-sm font-light">
              A boutique luxury real estate firm helping buyers, sellers, and investors move with confidence — nationwide.
            </p>
            <div className="mt-6 space-y-2 text-[13.5px]">
              <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-gold" /> +1 (555) 014-7823</div>
              <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-gold" /> hello@ireaf.com</div>
              <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-gold" /> 1200 Market Street, New York, NY</div>
            </div>
          </div>
          {[
            { title: "Explore", items: ["Buy a Home", "Sell Your Property", "Investment Properties", "Luxury Homes", "Commercial Real Estate", "Featured Listings"] },
            { title: "Markets", items: ["New York, NY", "Miami, FL", "Los Angeles, CA", "Chicago, IL", "Portland, OR", "All Locations"] },
            { title: "Company", items: ["About Us", "Our Agents", "Journal", "Careers", "Privacy Policy", "Terms of Service"] },
          ].map((col) => (
            <div key={col.title}>
              <div className="text-white text-[11px] uppercase tracking-[0.22em] font-semibold">{col.title}</div>
              <ul className="mt-5 space-y-3 text-[13.5px]">
                {col.items.map((it) => (
                  <li key={it}><a href="#" className="hover:text-gold transition-colors">{it}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[12px]">
          <div>© {new Date().getFullYear()} IREAF LLC · Licensed Real Estate Brokerage · Equal Housing Opportunity</div>
          <div className="flex items-center gap-4">
            <span>License #01234567</span>
            <span className="text-gold">·</span>
            <span>MLS Member</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ---------- Sticky ----------
function StickyActions() {
  const [chatOpen, setChatOpen] = useState(false);
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {chatOpen && (
        <div className="w-[280px] bg-card border border-border shadow-elevate p-5 animate-in fade-in slide-in-from-bottom-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-gold animate-pulse" />
              <span className="text-[12px] uppercase tracking-[0.16em] font-semibold text-navy-deep">Live Chat</span>
            </div>
            <button onClick={() => setChatOpen(false)} className="text-muted-foreground text-lg leading-none">×</button>
          </div>
          <p className="mt-3 text-[13px] text-muted-foreground leading-relaxed">
            An IREAF agent is online now. Send a message and we'll respond within minutes.
          </p>
          <a href="#contact" onClick={() => setChatOpen(false)} className="mt-4 inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.16em] font-semibold text-gold">
            Start conversation <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
      <div className="flex flex-col gap-2.5">
        <a
          href="tel:+15550147823"
          aria-label="Call agent"
          className="grid h-12 w-12 place-items-center bg-card border border-border text-navy-deep shadow-card hover:bg-navy-deep hover:text-white transition-colors"
        >
          <Phone className="h-4.5 w-4.5" />
        </a>
        <button
          onClick={() => setChatOpen((v) => !v)}
          aria-label="Live chat"
          className="grid h-12 w-12 place-items-center bg-card border border-border text-navy-deep shadow-card hover:bg-navy-deep hover:text-white transition-colors"
        >
          <MessageCircle className="h-4.5 w-4.5" />
        </button>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 h-12 px-5 bg-gold text-navy-deep text-[11.5px] uppercase tracking-[0.16em] font-semibold shadow-elevate hover:bg-gold/90 transition-colors"
        >
          <CalendarCheck2 className="h-4 w-4" /> Contact Agent
        </a>
      </div>
    </div>
  );
}

// ---------- Page ----------
function HomePage() {
  return (
    <div className="bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <FeaturedListings />
        <Services />
        <WhyChoose />
        <Communities />
        <Results />
        <Testimonials />
        <CalcAndMap />
        <Faq />
        <LeadForm />
        <Blog />
      </main>
      <Footer />
      <StickyActions />
    </div>
  );
}
