import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, productsByCategory, type Category } from "@/lib/products";
import { ArrowLeft } from "lucide-react";

const SLUGS = CATEGORIES.map((c) => c.id) as Category[];

export const Route = createFileRoute("/category/$slug")({
  head: ({ params }) => {
    const c = CATEGORIES.find((x) => x.id === params.slug);
    const name = c?.name ?? "Category";
    return {
      meta: [
        { title: `${name} — LuxeTime` },
        { name: "description", content: `${name}: ${c?.blurb ?? "Curated watches"} at LuxeTime.` },
        { property: "og:title", content: `${name} — LuxeTime` },
        { property: "og:description", content: c?.blurb ?? "Curated watches at LuxeTime." },
      ],
    };
  },
  loader: ({ params }) => {
    if (!SLUGS.includes(params.slug as Category)) throw notFound();
    return null;
  },
  notFoundComponent: () => (
    <Layout>
      <div className="container-luxe py-32 text-center">
        <h1 className="font-serif text-4xl">Category not found</h1>
        <Link to="/categories" className="mt-6 inline-block gold-text">
          Browse all categories
        </Link>
      </div>
    </Layout>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const cat = CATEGORIES.find((c) => c.id === slug)!;
  const products = productsByCategory(slug as Category);

  return (
    <Layout>
      <section className="bg-[var(--cream)] py-16">
        <div className="container-luxe">
          <Link
            to="/categories"
            className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Categories
          </Link>
          <p className="mt-6 text-[11px] tracking-[0.3em] text-[var(--gold)] uppercase">
            {products.length} pieces
          </p>
          <h1 className="mt-3 font-serif text-5xl md:text-6xl">{cat.name}</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">{cat.blurb}</p>
        </div>
      </section>

      <section className="container-luxe py-16">
        {products.length === 0 ? (
          <p className="text-center py-24 text-muted-foreground">No products in this category yet.</p>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}
