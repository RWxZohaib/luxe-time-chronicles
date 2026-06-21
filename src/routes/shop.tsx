import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS, type Category } from "@/lib/products";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All Watches — LuxeTime" },
      { name: "description", content: "Browse our full collection of luxury, smart, sports and analog watches." },
    ],
  }),
  component: Shop,
});

function Shop() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [sort, setSort] = useState<"featured" | "low" | "high" | "rating">("featured");

  let items = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category.includes(filter));
  items = [...items].sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <Layout>
      <section className="bg-[var(--cream)] py-16">
        <div className="container-luxe">
          <p className="text-[11px] tracking-[0.3em] text-[var(--gold)] uppercase">Shop</p>
          <h1 className="mt-3 font-serif text-5xl md:text-6xl">The Collection</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            {PRODUCTS.length} timepieces across {CATEGORIES.length} categories. Authenticated, insured, and ready to ship.
          </p>
        </div>
      </section>

      <section className="container-luxe py-12">
        <div className="flex flex-wrap items-center gap-3 mb-10">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-full text-xs tracking-wide border transition ${
              filter === "all" ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground"
            }`}
          >
            All
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setFilter(c.id)}
              className={`px-4 py-2 rounded-full text-xs tracking-wide border transition ${
                filter === c.id ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground"
              }`}
            >
              {c.name}
            </button>
          ))}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="ml-auto h-10 px-4 rounded-full border border-border bg-background text-sm"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {items.length === 0 ? (
          <p className="text-center py-20 text-muted-foreground">No pieces match this filter.</p>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12">
            {items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>
    </Layout>
  );
}
