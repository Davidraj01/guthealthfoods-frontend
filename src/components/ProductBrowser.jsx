import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import { useProducts } from '../hooks/useProducts';
import { CATEGORIES } from '../lib/config';

// Pure client-side product-name search (zero extra API calls after initial load).
function filterByName(list, query, category) {
  const base = category === 'all' ? list : list.filter((p) => p.category === category);
  const cleaned = query.trim().toLowerCase();
  if (!cleaned) return base;
  const terms = cleaned.split(/\s+/).filter(Boolean);
  return base.filter((p) => {
    const name = (p.name || '').toLowerCase();
    return terms.every((t) => name.includes(t));
  });
}

// Category pills + instant client-side JS search bar + stable zero-jump product grid.
// Used on Home (featured) and Shop (everything).
export default function ProductBrowser({ initialCategory = 'all', featuredOnly = false, limit }) {
  const { products, loading, error, reload } = useProducts();
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const inputRef = useRef(null);

  const safeProducts = useMemo(() => (Array.isArray(products) ? products : []), [products]);
  const trimmedQuery = query.trim();

  const visible = useMemo(() => {
    let list = filterByName(safeProducts, trimmedQuery, category);
    if (!trimmedQuery && featuredOnly && category === 'all') {
      const f = list.filter((p) => p.featured);
      list = f.length ? f : list;
    }
    return limit && !trimmedQuery ? list.slice(0, limit) : list;
  }, [safeProducts, trimmedQuery, category, featuredOnly, limit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    inputRef.current?.blur();
  };

  const clearSearch = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  const clearFilters = () => {
    setQuery('');
    setCategory('all');
  };

  const showStatus = !loading && !error && Boolean(trimmedQuery);

  return (
    <div>
      {/* Responsive Search + Category Filter Toolbar */}
      <div className="mb-6 flex flex-col items-center gap-3.5 sm:mb-8 sm:gap-4">
        <form
          onSubmit={handleSubmit}
          role="search"
          className="flex w-full max-w-xl items-center gap-1.5 rounded-full border border-forest/15 bg-white p-1.5 pl-3.5 shadow-soft transition-colors focus-within:border-forest focus-within:ring-2 focus-within:ring-forest/15 sm:gap-2 sm:pl-4"
        >
          <Search className="h-4 w-4 shrink-0 text-forest/65" aria-hidden />
          {/* type="text" prevents the browser's duplicate blue native clear (×) button */}
          <input
            ref={inputRef}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && query) {
                e.preventDefault();
                clearSearch();
              }
            }}
            placeholder="Search by product name (e.g. cashew, laddu, flax)..."
            aria-label="Search products by name"
            className="w-full min-w-0 bg-transparent text-sm text-forest-dark placeholder:text-roast/50 outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Clear search"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-roast/60 transition hover:bg-forest/10 hover:text-forest-dark"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="submit"
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full bg-forest px-3.5 font-display text-xs font-bold text-cream transition hover:bg-forest-light sm:px-5 sm:text-sm"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </form>

        {/* Category pill tabs */}
        <div
          className="flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full border border-forest/15 bg-white p-1.5 shadow-soft"
          role="tablist"
          aria-label="Product categories"
        >
          {CATEGORIES.map((c) => {
            const isActive = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setCategory(c.id)}
                className={`relative rounded-full px-3.5 py-2 font-display text-xs font-semibold transition-colors sm:px-5 sm:text-sm ${
                  isActive ? 'text-cream' : 'text-forest hover:text-forest-dark'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="shop-category-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-forest shadow-sm"
                  />
                )}
                <span className="relative z-10">{c.label}</span>
              </button>
            );
          })}
        </div>

        {/* Fixed-height status line prevents the product grid from jumping when typing */}
        <div className="flex h-5 items-center justify-center text-xs font-medium text-roast/75" aria-live="polite">
          {showStatus ? (
            <span>
              Showing <strong className="text-forest-dark">{visible.length}</strong> result{visible.length === 1 ? '' : 's'} for &ldquo;{trimmedQuery}&rdquo;
            </span>
          ) : (
            <span className="sr-only">Showing all products</span>
          )}
        </div>
      </div>

      {/* Stable min-height wrapper prevents page jump/collapse while searching */}
      <div className="min-h-[420px]">
        {loading && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-busy>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-[460px] animate-pulse rounded-2xl bg-forest/5" />
            ))}
          </div>
        )}

        {error && !loading && (
          <div className="mx-auto max-w-md rounded-2xl bg-white p-6 text-center shadow-soft">
            <p className="font-semibold">We could not load the products.</p>
            <p className="mt-1 text-sm text-roast/70">{error}</p>
            <button type="button" onClick={reload} className="btn-green mt-4">Try again</button>
          </div>
        )}

        {!loading && !error && visible.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((p) => (
              <div key={p._id} className="h-full">
                <ProductCard product={p} onOpen={setSelected} />
              </div>
            ))}
          </div>
        )}

        {!loading && !error && visible.length === 0 && (
          <div className="mx-auto max-w-md rounded-2xl border border-forest/10 bg-white p-8 text-center shadow-soft">
            <p className="font-display text-lg font-bold text-forest-dark">No products found</p>
            <p className="mt-1 text-sm text-roast/70">
              Try searching for &ldquo;cashew&rdquo;, &ldquo;laddu&rdquo;, &ldquo;flax&rdquo;, or &ldquo;raisins&rdquo;.
            </p>
            <button type="button" onClick={clearFilters} className="btn-green mt-4 !py-2.5 text-sm">
              Reset filters
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && <ProductModal key={selected._id} product={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}
