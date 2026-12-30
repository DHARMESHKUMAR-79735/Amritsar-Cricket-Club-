import React, { useState } from 'react';
import { Plus, RotateCcw, Star, Trash2, X } from 'lucide-react';
import { IMAGE_PRESETS, MAX_TOP_5 } from '../data/catalog';
import { CATEGORIES } from '../types/store';
import type { Category, HeroBanner, Product } from '../types/store';
import { formatInr, validateProductInput } from '../utils/store';

interface AdminDashboardProps {
  heroBanner: HeroBanner;
  products: Product[];
  onUpdateHero: (next: HeroBanner) => void;
  onAddProduct: (product: Omit<Product, 'id' | 'isTop5'>) => void;
  onToggleTop5: (id: string) => string | undefined;
  onUpdatePrice: (id: string, priceInr: number) => void;
  onDeleteProduct: (id: string) => void;
  onResetCatalog: () => void;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  heroBanner,
  products,
  onUpdateHero,
  onAddProduct,
  onToggleTop5,
  onUpdatePrice,
  onDeleteProduct,
  onResetCatalog,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('SS');
  const [category, setCategory] = useState<Category>('Bats');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState<string>(IMAGE_PRESETS[0].src);
  const [formError, setFormError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [top5Warning, setTop5Warning] = useState<string | null>(null);

  const top5Count = products.filter((p) => p.isTop5).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const result = validateProductInput({
      name,
      brand,
      category,
      priceInr: price,
      description,
      imageUrl,
    });
    if (!result.valid || !result.product) {
      setFormError(result.error || 'Please check the product details.');
      return;
    }

    onAddProduct(result.product);
    setFormError(null);
    setFeedback(`Added "${result.product.name}" to the storefront.`);
    setName('');
    setPrice('');
    setDescription('');
  };

  const handleTop5Toggle = (id: string) => {
    setFeedback(null);
    const warning = onToggleTop5(id);
    setTop5Warning(warning || null);
  };

  return (
    <section
      id="admin-panel"
      aria-label="Admin Dashboard"
      className="rounded-2xl border border-[#E5B95C]/35 bg-[#121A18] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#22302C] pb-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#F4F2EC]">
            Admin Dashboard
          </h2>
          <p className="mt-1 text-sm text-[#9AA6A2]">
            Changes save automatically in this browser.
            <span className="mx-1.5 text-[#4B5B56]" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums text-[#E5B95C]">
              {top5Count}/{MAX_TOP_5} Top 5 slots used
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onResetCatalog();
              setFeedback('Catalog reset to default items.');
              setTop5Warning(null);
            }}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[#2A3B36] px-3.5 py-2 text-xs font-medium text-[#D6DBD8] transition-colors hover:border-[#E5B95C]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin dashboard"
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg bg-[#1F2C29] px-3.5 py-2 text-xs font-semibold text-[#F4F2EC] transition-colors hover:bg-[#2A3B36]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>
      </div>

      {/* Hero banner editor */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-[#E5B95C]">Hero Banner Text</h3>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="hero-headline-input" className="block text-xs font-medium text-[#9AA6A2]">
              Headline
            </label>
            <input
              id="hero-headline-input"
              type="text"
              value={heroBanner.headline}
              onChange={(e) => onUpdateHero({ ...heroBanner, headline: e.target.value })}
              placeholder="Enter hero headline"
              className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm text-[#F4F2EC] placeholder:text-[#5F6F6A] focus:border-[#10B981] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="hero-offer-input" className="block text-xs font-medium text-[#9AA6A2]">
              Special Offer Line
            </label>
            <input
              id="hero-offer-input"
              type="text"
              value={heroBanner.offer}
              onChange={(e) => onUpdateHero({ ...heroBanner, offer: e.target.value })}
              placeholder="Enter offer text"
              className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm text-[#F4F2EC] placeholder:text-[#5F6F6A] focus:border-[#10B981] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Add new product form */}
      <form onSubmit={handleSubmit} noValidate className="mt-8 border-t border-[#22302C] pt-6">
        <h3 className="text-sm font-semibold text-[#E5B95C]">Add New Equipment</h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <label htmlFor="new-product-name" className="block text-xs font-medium text-[#9AA6A2]">
              Product Name
            </label>
            <input
              id="new-product-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (formError) setFormError(null);
              }}
              placeholder="e.g. Grade A English Willow Bat"
              className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm text-[#F4F2EC] placeholder:text-[#5F6F6A] focus:border-[#10B981] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="new-product-brand" className="block text-xs font-medium text-[#9AA6A2]">
              Brand
            </label>
            <input
              id="new-product-brand"
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="SS, SG, MRF"
              className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm text-[#F4F2EC] placeholder:text-[#5F6F6A] focus:border-[#10B981] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="new-product-category" className="block text-xs font-medium text-[#9AA6A2]">
              Category
            </label>
            <select
              id="new-product-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="new-product-price" className="block text-xs font-medium text-[#9AA6A2]">
              Price (INR)
            </label>
            <input
              id="new-product-price"
              type="number"
              min="1"
              step="1"
              value={price}
              onChange={(e) => {
                setPrice(e.target.value);
                if (formError) setFormError(null);
              }}
              placeholder="2499"
              className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm tabular-nums text-[#F4F2EC] placeholder:text-[#5F6F6A] focus:border-[#10B981] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="new-product-preset" className="block text-xs font-medium text-[#9AA6A2]">
              Studio Image Preset
            </label>
            <select
              id="new-product-preset"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
            >
              {IMAGE_PRESETS.map((preset) => (
                <option key={preset.src} value={preset.src}>
                  {preset.label}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="new-product-desc" className="block text-xs font-medium text-[#9AA6A2]">
              Short Description (optional)
            </label>
            <input
              id="new-product-desc"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Sweet spot, finish, weight, or fit note"
              className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm text-[#F4F2EC] placeholder:text-[#5F6F6A] focus:border-[#10B981] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg bg-[#10B981] px-5 py-2 text-sm font-semibold text-[#061A14] transition-colors hover:bg-[#34D399]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Product</span>
          </button>
          {formError && (
            <p role="alert" className="text-xs font-medium text-rose-300">
              {formError}
            </p>
          )}
          {feedback && (
            <p role="status" className="text-xs font-medium text-[#34D399]">
              {feedback}
            </p>
          )}
        </div>
      </form>

      {/* Inventory table */}
      <div className="mt-8 border-t border-[#22302C] pt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-[#E5B95C]">
            Catalog Inventory ({products.length})
          </h3>
          {top5Warning && (
            <p role="alert" className="text-xs font-medium text-amber-300">
              {top5Warning}
            </p>
          )}
        </div>

        <div className="mt-3 divide-y divide-[#1E2A27] border-t border-[#1E2A27]">
          {products.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-[#F4F2EC]">{item.name}</p>
                <p className="text-xs text-[#9AA6A2]">
                  {item.brand}
                  <span className="mx-1.5 text-[#4B5B56]" aria-hidden="true">
                    ·
                  </span>
                  {item.category}
                  <span className="mx-1.5 text-[#4B5B56]" aria-hidden="true">
                    ·
                  </span>
                  <span className="tabular-nums text-[#E5B95C]">{formatInr(item.priceInr)}</span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor={`price-${item.id}`} className="sr-only">
                  Update price for {item.name}
                </label>
                <input
                  id={`price-${item.id}`}
                  type="number"
                  min="1"
                  value={item.priceInr}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    if (Number.isFinite(next) && next > 0) {
                      onUpdatePrice(item.id, Math.round(next));
                    }
                  }}
                  className="w-24 rounded-lg border border-[#2A3B36] bg-[#0B1110] px-2.5 py-1.5 text-xs tabular-nums text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleTop5Toggle(item.id)}
                  aria-label={
                    item.isTop5
                      ? `Remove ${item.name} from Top 5`
                      : `Feature ${item.name} in Top 5`
                  }
                  className={`inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    item.isTop5
                      ? 'bg-[#E5B95C]/20 text-[#E5B95C] hover:bg-[#E5B95C]/30'
                      : 'border border-[#2A3B36] text-[#B8C2BE] hover:border-[#E5B95C] hover:text-[#E5B95C]'
                  }`}
                >
                  <Star
                    className="h-3.5 w-3.5"
                    fill={item.isTop5 ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                  <span>{item.isTop5 ? 'In Top 5' : 'Set Top 5'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDeleteProduct(item.id);
                    setTop5Warning(null);
                  }}
                  aria-label={`Delete ${item.name}`}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#2A3B36] text-[#9AA6A2] transition-colors hover:border-rose-400/60 hover:text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
