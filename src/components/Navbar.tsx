import { Link } from "@tanstack/react-router";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/categories", label: "Categories" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="container-luxe flex h-20 items-center gap-6">
        <button
          className="md:hidden -ml-1 p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="font-serif text-2xl tracking-tight">
            Luxe<span className="gold-text font-semibold">Time</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 ml-6 text-sm">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-foreground/70 hover:text-foreground transition-colors story-link"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <button
            onClick={() => setSearchOpen((v) => !v)}
            className="p-2.5 rounded-full hover:bg-muted transition"
            aria-label="Search"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>
          <ThemeToggle />
          <button className="p-2.5 rounded-full hover:bg-muted transition hidden sm:inline-flex" aria-label="Account">
            <User className="h-[18px] w-[18px]" />
          </button>
          <Link
            to="/cart"
            className="relative p-2.5 rounded-full hover:bg-muted transition"
            aria-label="Cart"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-[18px] min-w-[18px] px-1 rounded-full bg-foreground text-background text-[10px] font-semibold grid place-items-center">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-border/60 bg-background animate-fade-in">
          <div className="container-luxe py-4">
            <div className="flex items-center gap-3 border-b border-border pb-3">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                autoFocus
                placeholder="Search for brands, models, references…"
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
              />
            </div>
          </div>
        </div>
      )}

      {open && (
        <div className="md:hidden border-t border-border/60 bg-background">
          <nav className="container-luxe py-4 flex flex-col gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-3 text-sm border-b border-border/40 last:border-0"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
