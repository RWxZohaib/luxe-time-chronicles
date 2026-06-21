import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — LuxeTime" },
      { name: "description", content: "Speak with a LuxeTime concierge — by email, phone, or in our Geneva salon." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <Layout>
      <section className="container-luxe py-20">
        <div className="max-w-2xl">
          <p className="text-[11px] tracking-[0.3em] text-[var(--gold)] uppercase">Contact</p>
          <h1 className="mt-3 font-serif text-5xl md:text-6xl">Get in touch</h1>
          <p className="mt-4 text-muted-foreground">
            Our concierge replies within one business day. For appointments at our Geneva salon, please mention your preferred dates.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-[1fr_360px] gap-12">
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              {["First name", "Last name"].map((l) => (
                <label key={l} className="block">
                  <span className="text-xs tracking-wide text-muted-foreground uppercase">{l}</span>
                  <input required className="mt-1.5 w-full h-12 px-4 rounded-xl bg-secondary outline-none focus:bg-background focus:ring-1 focus:ring-[var(--gold)] text-sm" />
                </label>
              ))}
            </div>
            <label className="block">
              <span className="text-xs tracking-wide text-muted-foreground uppercase">Email</span>
              <input type="email" required className="mt-1.5 w-full h-12 px-4 rounded-xl bg-secondary outline-none focus:bg-background focus:ring-1 focus:ring-[var(--gold)] text-sm" />
            </label>
            <label className="block">
              <span className="text-xs tracking-wide text-muted-foreground uppercase">Subject</span>
              <input className="mt-1.5 w-full h-12 px-4 rounded-xl bg-secondary outline-none focus:bg-background focus:ring-1 focus:ring-[var(--gold)] text-sm" />
            </label>
            <label className="block">
              <span className="text-xs tracking-wide text-muted-foreground uppercase">Message</span>
              <textarea rows={6} required className="mt-1.5 w-full p-4 rounded-xl bg-secondary outline-none focus:bg-background focus:ring-1 focus:ring-[var(--gold)] text-sm resize-none" />
            </label>
            <button className="h-12 px-8 rounded-full bg-foreground text-background text-sm font-medium hover:bg-foreground/90">
              {sent ? "Message sent ✓" : "Send Message"}
            </button>
          </form>

          <aside className="space-y-6">
            {[
              { i: Mail, t: "Email", v: "concierge@luxetime.com" },
              { i: Phone, t: "Phone", v: "+41 22 555 0198" },
              { i: MapPin, t: "Salon", v: "Rue du Rhône 42, 1204 Geneva" },
            ].map((c) => (
              <div key={c.t} className="p-6 rounded-2xl border border-border">
                <c.i className="h-5 w-5 text-[var(--gold)]" />
                <div className="mt-3 text-xs text-muted-foreground uppercase tracking-wide">{c.t}</div>
                <div className="mt-1 font-serif text-lg">{c.v}</div>
              </div>
            ))}
            <div className="p-6 rounded-2xl bg-[var(--cream)]">
              <div className="text-xs text-muted-foreground uppercase tracking-wide">Hours</div>
              <div className="mt-3 text-sm space-y-1.5">
                <div className="flex justify-between"><span>Mon–Fri</span><span>10:00 — 19:00</span></div>
                <div className="flex justify-between"><span>Saturday</span><span>11:00 — 17:00</span></div>
                <div className="flex justify-between"><span>Sunday</span><span>By appointment</span></div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
