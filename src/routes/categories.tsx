import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { CATEGORIES, PRODUCTS, productsByCategory } from "@/lib/products";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Categories — LuxeTime" },
      { name: "description", content: "Explore watch categories: luxury, smart, sports, digital, analog, men's, women's and limited editions." },
    ],
  }),
  component: Categories,
});

function Categories() {
  return (
    <Layout>
      <section className="bg-[var(--cream)] py-16">
        <div className="container-luxe">
          <p className="text-[11px] tracking-[0.3em] text-[var(--gold)] uppercase">Browse</p>
          <h1 className="mt-3 font-serif text-5xl md:text-6xl">Categories</h1>
        </div>
      </section>

      <section className="container-luxe py-16">
        <div className="grid md:grid-cols-2 gap-6">
          {CATEGORIES.map((c, i) => {
            const products = productsByCategory(c.id);
            const cover = products[0]?.image ?? PRODUCTS[i % PRODUCTS.length].image;
            return (
              <Link
                key={c.id}
                to="/category/$slug"
                params={{ slug: c.id }}
                className="group relative aspect-[16/10] overflow-hidden rounded-3xl bg-secondary"
              >
                <img
                  src={cover}
                  alt={c.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-white flex items-end justify-between">
                  <div>
                    <p className="text-[11px] tracking-[0.3em] text-[var(--gold)] uppercase">{products.length} pieces</p>
                    <h3 className="mt-2 font-serif text-3xl">{c.name}</h3>
                    <p className="text-white/70 text-sm mt-1">{c.blurb}</p>
                  </div>
                  <ArrowUpRight className="h-6 w-6 transition group-hover:rotate-45" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </Layout>
  );
}
