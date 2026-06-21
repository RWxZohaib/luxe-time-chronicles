import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import hero from "@/assets/hero-watch.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — LuxeTime" },
      { name: "description", content: "Since 1998, LuxeTime has curated the world's most considered timepieces." },
    ],
  }),
  component: About,
});

const FAQS = [
  { q: "Are all watches authentic?", a: "Every timepiece is verified by our in-house watchmakers and comes with original papers when applicable, plus our own LuxeTime certificate of authenticity." },
  { q: "What is your warranty policy?", a: "All watches include a 5-year LuxeTime warranty covering manufacturer defects, in addition to any maison-provided coverage." },
  { q: "Do you ship internationally?", a: "Yes — we ship insured to over 90 countries. Shipping is complimentary on orders above $500." },
  { q: "Can I return a watch?", a: "We offer a 30-day return window for unworn pieces in original condition with all packaging and papers." },
  { q: "Do you accept trade-ins?", a: "Yes. Reach out via our contact page with photos and reference numbers and our team will reply within 48 hours." },
];

function About() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Layout>
      <section className="bg-[oklch(0.08_0_0)] text-white py-24">
        <div className="container-luxe grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[11px] tracking-[0.3em] text-[var(--gold)] uppercase">Maison</p>
            <h1 className="mt-3 font-serif text-5xl md:text-6xl leading-tight">
              A quiet obsession,<br /><span className="gold-text italic">since 1998.</span>
            </h1>
            <p className="mt-6 text-white/70 leading-relaxed max-w-md">
              LuxeTime began as a small atelier in Geneva. Three generations later we remain devoted to one craft: connecting collectors with the timepieces that move them.
            </p>
          </div>
          <img src={hero} alt="" className="rounded-3xl" />
        </div>
      </section>

      <section className="container-luxe py-24 grid md:grid-cols-3 gap-12 text-center">
        {[
          { n: "25+", l: "Years of curation" },
          { n: "28", l: "Maison partners" },
          { n: "12K", l: "Collectors served" },
        ].map((s) => (
          <div key={s.l}>
            <div className="font-serif text-6xl gold-text">{s.n}</div>
            <div className="mt-2 text-sm text-muted-foreground tracking-wide">{s.l}</div>
          </div>
        ))}
      </section>

      <section className="bg-[var(--cream)] py-24">
        <div className="container-luxe max-w-3xl">
          <p className="text-[11px] tracking-[0.3em] text-[var(--gold)] uppercase text-center">FAQ</p>
          <h2 className="mt-3 font-serif text-4xl text-center">Frequently Asked</h2>
          <div className="mt-12 space-y-3">
            {FAQS.map((f, i) => (
              <div key={f.q} className="bg-background rounded-2xl border border-border">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex justify-between items-center p-6 text-left"
                >
                  <span className="font-serif text-lg">{f.q}</span>
                  {open === i ? <Minus className="h-4 w-4 text-[var(--gold)]" /> : <Plus className="h-4 w-4 text-[var(--gold)]" />}
                </button>
                {open === i && (
                  <div className="px-6 pb-6 text-sm text-muted-foreground leading-relaxed animate-fade-in">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
