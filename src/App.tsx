import { useEffect, useMemo, useState } from 'react';
import { MessageCircle, Search, X } from 'lucide-react';
import { AdminDashboard } from './components/AdminDashboard';
import { ClubHighlights } from './components/ClubHighlights';
import { CustomerReviews } from './components/CustomerReviews';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Header } from './components/Header';
import { IntroSplash } from './components/IntroSplash';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { SafeImage } from './components/SafeImage';
import { VisitSection } from './components/VisitSection';
import {
  DEFAULT_HERO_BANNER,
  HERO_STORAGE_KEY,
  IMAGES,
  INITIAL_PRODUCTS,
  SHOP,
  STORAGE_KEY,
} from './data/catalog';
import { CATEGORY_FILTERS } from './types/store';
import type { CategoryFilter, HeroBanner, Product } from './types/store';
import {
  buildWhatsAppLink,
  filterProducts,
  getTopFiveProducts,
  toggleProductTop5,
} from './utils/store';

function loadProducts(): Product[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as Product[];
      }
    }
  } catch {
    // Ignore storage read errors and fall back to seed catalog
  }
  return INITIAL_PRODUCTS;
}

function loadHeroBanner(): HeroBanner {
  try {
    const saved = localStorage.getItem(HERO_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<HeroBanner>;
      if (parsed && typeof parsed.headline === 'string' && typeof parsed.offer === 'string') {
        return { headline: parsed.headline, offer: parsed.offer };
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_HERO_BANNER;
}

function shouldSkipIntro(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => !shouldSkipIntro());
  const [adminOpen, setAdminOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [heroBanner, setHeroBanner] = useState<HeroBanner>(loadHeroBanner);
  const [products, setProducts] = useState<Product[]>(loadProducts);

  useEffect(() => {
    if (!showIntro) return;
    const timer = window.setTimeout(() => setShowIntro(false), 1800);
    return () => window.clearTimeout(timer);
  }, [showIntro]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(HERO_STORAGE_KEY, JSON.stringify(heroBanner));
    } catch {
      // Ignore quota errors
    }
  }, [heroBanner]);

  const top5 = useMemo(() => getTopFiveProducts(products), [products]);
  const filteredProducts = useMemo(
    () => filterProducts(products, activeCategory, searchQuery),
    [products, activeCategory, searchQuery]
  );

  const handleToggleAdmin = () => {
    setAdminOpen((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => {
          document.getElementById('admin-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
      }
      return next;
    });
  };

  const handleAddProduct = (input: Omit<Product, 'id' | 'isTop5'>) => {
    setProducts((prev) => {
      const currentTopCount = prev.filter((p) => p.isTop5).length;
      const item: Product = {
        ...input,
        id: `item-${Date.now()}`,
        isTop5: currentTopCount < 5,
      };
      return [item, ...prev];
    });
  };

  const handleToggleTop5 = (id: string): string | undefined => {
    const result = toggleProductTop5(products, id);
    if (!result.warning) {
      setProducts(result.products);
    }
    return result.warning;
  };

  const handleUpdatePrice = (id: string, priceInr: number) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, priceInr } : p)));
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setSelectedProduct((prev) => (prev?.id === id ? null : prev));
  };

  const handleResetCatalog = () => {
    setProducts(INITIAL_PRODUCTS);
    setHeroBanner(DEFAULT_HERO_BANNER);
  };

  return (
    <div id="top" className="min-h-screen bg-[#0B1110] text-[#F4F2EC]">
      <IntroSplash visible={showIntro} onDismiss={() => setShowIntro(false)} />

      <Header adminOpen={adminOpen} onToggleAdmin={handleToggleAdmin} />

      <main className="mx-auto max-w-7xl space-y-16 px-4 py-8 sm:px-6 lg:space-y-20 lg:px-8 lg:py-12">
        {/* Hero Section */}
        <section
          aria-labelledby="hero-heading"
          className="grid items-stretch gap-8 overflow-hidden rounded-2xl border border-[#22302C] bg-[#111917] lg:grid-cols-12"
        >
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6 lg:p-12">
            <p className="text-xs font-semibold tracking-wide text-[#E5B95C]">
              {heroBanner.offer}
            </p>
            <h1
              id="hero-heading"
              className="mt-4 max-w-xl font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#F4F2EC] [text-wrap:balance]"
            >
              {heroBanner.headline}
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#A9B4B0] sm:text-base">
              {SHOP.address}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#D6DBD8]">
              {SHOP.hours}
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#catalog"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#10B981] px-6 py-2.5 text-sm font-semibold text-[#061A14] whitespace-nowrap transition-colors hover:bg-[#34D399] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34D399]"
                >
                  Explore Collection
                </a>
                <a
                  href={buildWhatsAppLink(
                    `Sat Sri Akal Ji! I want to enquire about cricket gear at ${SHOP.name}.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#2A3B36] px-5 py-2.5 text-sm font-medium text-[#E5EAE7] whitespace-nowrap transition-colors hover:border-[#34D399] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
                <a
                  href={SHOP.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#E5B95C] underline-offset-4 transition-colors hover:underline"
                >
                  Follow {SHOP.instagramHandle}
                </a>
                <span className="text-[#3F4E49]" aria-hidden="true">
                  ·
                </span>
                <a
                  href={SHOP.mapsQuery}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#B8C2BE] underline-offset-4 transition-colors hover:text-[#34D399] hover:underline"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0D1412] lg:col-span-6 lg:aspect-auto lg:min-h-[420px]">
            <SafeImage
              src={IMAGES.hero}
              alt="Handcrafted Kashmir willow cricket bat, stitched red leather ball, and batting gloves at Amritsar Cricket Club"
              className="lg:h-full"
              loading="eager"
            />
            <div
              className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#111917] via-[#111917]/20 to-transparent lg:block lg:w-28"
              aria-hidden="true"
            />
          </div>
        </section>

        {/* Admin Dashboard (opened from header) */}
        {adminOpen && (
          <AdminDashboard
            heroBanner={heroBanner}
            products={products}
            onUpdateHero={setHeroBanner}
            onAddProduct={handleAddProduct}
            onToggleTop5={handleToggleTop5}
            onUpdatePrice={handleUpdatePrice}
            onDeleteProduct={handleDeleteProduct}
            onResetCatalog={handleResetCatalog}
            onClose={() => setAdminOpen(false)}
          />
        )}

        {/* Top 5 Picks — all 5 visible together with 3s auto-rotate */}
        <section id="top-picks" aria-labelledby="top-picks-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-2 border-b border-[#1E2926] pb-4">
            <div>
              <h2
                id="top-picks-heading"
                className="font-display text-2xl font-bold text-[#F4F2EC] sm:text-3xl"
              >
                Top 5 Picks
              </h2>
              <p className="mt-1 text-sm text-[#9AA6A2]">
                All 5 featured items visible together
                <span className="mx-1.5 text-[#4B5B56]" aria-hidden="true">
                  ·
                </span>
                Views rotate every 3 seconds
              </p>
            </div>
            <span className="text-xs font-medium tabular-nums text-[#E5B95C]">
              {top5.length} featured
            </span>
          </div>

          {top5.length === 0 ? (
            <div className="rounded-xl border border-[#22302C] bg-[#131C1A] p-8 text-center text-sm text-[#9AA6A2]">
              No products are marked as Top 5 yet. Open Admin to feature up to 5 items here.
            </div>
          ) : (
            <div
              data-testid="top-5-grid"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
            >
              {top5.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  compact
                  onInspect={setSelectedProduct}
                />
              ))}
            </div>
          )}
        </section>

        {/* Equipment Galleries */}
        <section id="catalog" aria-labelledby="catalog-heading">
          <div className="mb-6 flex flex-col gap-4 border-b border-[#1E2926] pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2
                id="catalog-heading"
                className="font-display text-2xl font-bold text-[#F4F2EC] sm:text-3xl"
              >
                Equipment Galleries
              </h2>
              <p className="mt-1 text-sm text-[#9AA6A2]">
                <span className="tabular-nums">{filteredProducts.length}</span>{' '}
                {filteredProducts.length === 1 ? 'item' : 'items'} shown
                {activeCategory !== 'All' && ` in ${activeCategory}`}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#73837E]"
                  aria-hidden="true"
                />
                <label htmlFor="catalog-search" className="sr-only">
                  Search equipment
                </label>
                <input
                  id="catalog-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search bats, SS, SG..."
                  className="min-h-10 w-full rounded-lg border border-[#24322E] bg-[#131C1A] py-2 pr-8 pl-9 text-xs text-[#F4F2EC] placeholder:text-[#6D7D78] focus:border-[#10B981] focus:outline-none sm:w-52"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer p-1 text-[#9AA6A2] hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div
                role="group"
                aria-label="Filter equipment by category"
                className="flex flex-wrap items-center gap-1 rounded-lg bg-[#131C1A] p-1 border border-[#22302C]"
              >
                {CATEGORY_FILTERS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={activeCategory === cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`min-h-8 cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] ${
                      activeCategory === cat
                        ? 'bg-[#E5B95C] text-[#14120B]'
                        : 'text-[#B8C2BE] hover:text-[#F4F2EC]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-[#22302C] bg-[#131C1A] p-10 text-center">
              <p className="text-sm text-[#A9B4B0]">
                No cricket gear matched your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 inline-flex min-h-9 cursor-pointer items-center rounded-lg border border-[#2A3B36] px-4 py-1.5 text-xs font-semibold text-[#F4F2EC] hover:border-[#10B981]"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div
              data-testid="catalog-grid"
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onInspect={setSelectedProduct}
                />
              ))}
            </div>
          )}
        </section>

        {/* Why Choose Us Highlights */}
        <ClubHighlights />

        {/* Verified Google Reviews */}
        <CustomerReviews />

        {/* Visit Shop Section */}
        <VisitSection />
      </main>

      <footer className="mt-16 border-t border-[#1E2926] pt-6 pb-28 sm:pb-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#8A9894] sm:flex-row sm:px-6 lg:px-8">
          <p>
            {SHOP.name}
            <span className="mx-2 text-[#3F4E49]" aria-hidden="true">
              ·
            </span>
            {SHOP.city}
          </p>
          <p>
            Built by {SHOP.studio}
            <span className="mx-2 text-[#3F4E49]" aria-hidden="true">
              ·
            </span>
            {SHOP.packageNote}
          </p>
        </div>
      </footer>

      <FloatingWhatsApp />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
