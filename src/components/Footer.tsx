import { Link } from "@tanstack/react-router";
import { Instagram, Twitter, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-32 bg-[oklch(0.1_0_0)] text-[oklch(0.85_0_0)]">
      <div className="container-luxe py-20 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="font-serif text-2xl text-white">
            Luxe<span className="gold-text font-semibold">Time</span>
          </Link>
          <p className="mt-4 text-sm text-white/60 max-w-xs leading-relaxed">
            Curating the world's finest timepieces since 1998. Authorized dealer of the maisons we represent.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-9 w-9 grid place-items-center rounded-full border border-white/15 hover:border-[var(--gold)] hover:text-[var(--gold)] transition"
                aria-label="social"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {[
          { h: "Shop", l: [["All Watches", "/shop"], ["Categories", "/categories"], ["New Arrivals", "/shop"], ["Limited Edition", "/categories"]] },
          { h: "Support", l: [["Contact", "/contact"], ["FAQ", "/about"], ["Shipping", "/about"], ["Returns", "/about"]] },
          { h: "House", l: [["Our Story", "/about"], ["Journal", "/about"], ["Press", "/about"], ["Careers", "/about"]] },
        ].map((col) => (
          <div key={col.h}>
            <h4 className="font-serif text-white text-lg mb-4">{col.h}</h4>
            <ul className="space-y-2.5 text-sm">
              {col.l.map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="text-white/60 hover:text-[var(--gold)] transition">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-luxe py-6 flex flex-col sm:flex-row justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} LuxeTime Maison. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
