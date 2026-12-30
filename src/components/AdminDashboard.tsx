import React, { useState } from 'react';
import {
  Check,
  Lock,
  Palette,
  Pencil,
  Plus,
  RotateCcw,
  Star,
  Trash2,
  Unlock,
  Upload,
  X,
} from 'lucide-react';
import { DEFAULT_ADMIN_PIN, IMAGE_PRESETS, MAX_TOP_5 } from '../data/catalog';
import type { CustomerReview } from '../data/reviews';
import { FONT_KEYS, PREMIUM_FONTS, PREMIUM_THEMES, THEME_KEYS } from '../data/themes';
import type { FontKey, ThemeKey } from '../data/themes';
import { CATEGORIES } from '../types/store';
import type { Category, OfferItem, Product, SiteContent } from '../types/store';
import {
  formatInr,
  isValidImageUrl,
  validateImageUploadFile,
  validateProductInput,
  verifyAdminPin,
} from '../utils/store';
import { SafeImage } from './SafeImage';

interface AdminDashboardProps {
  defaultUnlocked?: boolean;
  siteContent: SiteContent;
  products: Product[];
  reviews: CustomerReview[];
  themeKey: ThemeKey;
  fontKey: FontKey;
  visits: { total: number; today: number };
  onChangeTheme: (next: ThemeKey) => void;
  onChangeFont: (next: FontKey) => void;
  onUpdateSiteContent: (next: SiteContent) => void;
  onAddProduct: (product: Omit<Product, 'id' | 'isTop5'>) => void;
  onUpdateProduct: (id: string, patch: Partial<Omit<Product, 'id'>>) => void;
  onToggleTop5: (id: string) => string | undefined;
  onDeleteProduct: (id: string) => void;
  onAddReview: (review: { author: string; rating: number; text: string }) => void;
  onDeleteReview: (id: string) => void;
  onResetCatalog: () => void;
  onClose: () => void;
}

type AdminTab = 'products' | 'appearance' | 'reviews' | 'content';

function readImageAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read selected image.'));
      }
    };
    reader.onerror = () => reject(new Error('Could not read selected image.'));
    reader.readAsDataURL(file);
  });
}

function buildSlidesFromImages(images: string[]) {
  const safe = images.length > 0 ? images : [IMAGE_PRESETS[0].src];
  if (safe.length > 1) {
    return safe.map((src, i) => ({
      src,
      objectPosition: '50% 50%',
      scale: 1,
      label: `Photo ${i + 1}`,
    }));
  }
  return [
    { src: safe[0], objectPosition: '50% 50%', scale: 1, label: 'Primary view' },
    { src: safe[0], objectPosition: '50% 42%', scale: 1.24, label: 'Close-up detail' },
  ];
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  defaultUnlocked = false,
  siteContent,
  products,
  reviews,
  themeKey,
  fontKey,
  visits,
  onChangeTheme,
  onChangeFont,
  onUpdateSiteContent,
  onAddProduct,
  onUpdateProduct,
  onToggleTop5,
  onDeleteProduct,
  onAddReview,
  onDeleteReview,
  onResetCatalog,
  onClose,
}) => {
  const [unlocked, setUnlocked] = useState(defaultUnlocked);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('products');

  // Add product state (supports up to 4 uploaded images)
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('SS');
  const [category, setCategory] = useState<Category>('Bats');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [newImages, setNewImages] = useState<string[]>([IMAGE_PRESETS[0].src]);
  const [formError, setFormError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [top5Warning, setTop5Warning] = useState<string | null>(null);

  // Edit product state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editBrand, setEditBrand] = useState('');
  const [editCategory, setEditCategory] = useState<Category>('Bats');
  const [editPrice, setEditPrice] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editImages, setEditImages] = useState<string[]>([]);
  const [editError, setEditError] = useState<string | null>(null);

  // Add review state
  const [revAuthor, setRevAuthor] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');
  const [revError, setRevError] = useState<string | null>(null);

  const top5Count = products.filter((p) => p.isTop5).length;

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyAdminPin(pinInput)) {
      setUnlocked(true);
      setPinError(null);
      setPinInput('');
    } else {
      setPinError('Incorrect PIN. Please try again.');
    }
  };

  const handleMultiFileUpload = async (
    fileList: FileList | null,
    onSuccess: (urls: string[]) => void,
    onError: (msg: string) => void
  ) => {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList).slice(0, 4);
    for (const file of files) {
      const validationError = validateImageUploadFile(file);
      if (validationError) {
        onError(validationError);
        return;
      }
    }
    try {
      const urls = await Promise.all(files.map(readImageAsDataUrl));
      onSuccess(urls);
      onError('');
    } catch {
      onError('Failed to load one or more images. Please try smaller files.');
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const primaryUrl = newImages[0] || IMAGE_PRESETS[0].src;
    const result = validateProductInput({
      name,
      brand,
      category,
      priceInr: price,
      description,
      imageUrl: primaryUrl,
    });
    if (!result.valid || !result.product) {
      setFormError(result.error || 'Please check the product details.');
      return;
    }

    onAddProduct({
      ...result.product,
      images: newImages,
      slides: buildSlidesFromImages(newImages),
    });
    setFormError(null);
    setFeedback(`Added "${result.product.name}" to the storefront.`);
    setName('');
    setPrice('');
    setDescription('');
    setNewImages([IMAGE_PRESETS[0].src]);
  };

  const startEditing = (product: Product) => {
    setEditingId(product.id);
    setEditName(product.name);
    setEditBrand(product.brand);
    setEditCategory(product.category);
    setEditPrice(String(product.priceInr));
    setEditDescription(product.description);
    setEditImages(product.images.length > 0 ? product.images : [IMAGE_PRESETS[0].src]);
    setEditError(null);
    setFeedback(null);
  };

  const saveEdit = (id: string) => {
    const primaryUrl = editImages[0] || IMAGE_PRESETS[0].src;
    const result = validateProductInput({
      name: editName,
      brand: editBrand,
      category: editCategory,
      priceInr: editPrice,
      description: editDescription,
      imageUrl: primaryUrl,
    });
    if (!result.valid || !result.product) {
      setEditError(result.error || 'Please check the updated product details.');
      return;
    }

    onUpdateProduct(id, {
      name: result.product.name,
      brand: result.product.brand,
      category: result.product.category,
      priceInr: result.product.priceInr,
      description: result.product.description,
      images: editImages,
      slides: buildSlidesFromImages(editImages),
    });
    setEditingId(null);
    setEditError(null);
    setFeedback(`Updated "${result.product.name}".`);
  };

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revAuthor.trim() || !revText.trim()) {
      setRevError('Enter both reviewer name and comment.');
      return;
    }
    onAddReview({
      author: revAuthor.trim(),
      rating: revRating,
      text: revText.trim(),
    });
    setRevAuthor('');
    setRevRating(5);
    setRevText('');
    setRevError(null);
    setFeedback('Added customer review to storefront.');
  };

  const handleTop5Toggle = (id: string) => {
    setFeedback(null);
    const warning = onToggleTop5(id);
    setTop5Warning(warning || null);
  };

  const updateOfferField = (offerId: string, field: keyof OfferItem, value: string) => {
    onUpdateSiteContent({
      ...siteContent,
      offers: {
        ...siteContent.offers,
        items: siteContent.offers.items.map((item) =>
          item.id === offerId ? { ...item, [field]: value } : item
        ),
      },
    });
  };

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-[var(--acc-border-hover)] bg-[var(--acc-card-alt)] px-3.5 py-2.5 text-sm text-[var(--acc-text)] placeholder:text-[var(--acc-subtle)] focus:border-[var(--acc-primary)] focus:outline-none';

  const compactInputClass =
    'mt-1 w-full rounded-lg border border-[var(--acc-border-hover)] bg-[var(--acc-card-alt)] px-3 py-2 text-xs text-[var(--acc-text)] placeholder:text-[var(--acc-subtle)] focus:border-[var(--acc-primary)] focus:outline-none';

  if (!unlocked) {
    return (
      <section
        id="admin-panel"
        aria-label="Owner Panel Lock Screen"
        className="scroll-mt-20 rounded-2xl border border-[var(--acc-accent)] bg-[var(--acc-card)] p-6 text-[var(--acc-text)] sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--acc-accent)] bg-[var(--acc-card-alt)] text-[var(--acc-accent)]">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-[var(--acc-text)]">
                Owner Panel Locked
              </h2>
              <p className="mt-1 text-sm text-[var(--acc-muted)]">
                Enter the owner PIN to switch themes, fonts, edit products, manage reviews, and update site copy.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin panel"
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--acc-border-hover)] bg-[var(--acc-card-alt)] px-3.5 py-2 text-xs font-semibold text-[var(--acc-text)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <form onSubmit={handleUnlock} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="w-full sm:max-w-xs">
            <label htmlFor="admin-pin-input" className="block text-xs font-medium text-[var(--acc-muted)]">
              Owner PIN
            </label>
            <input
              id="admin-pin-input"
              type="password"
              inputMode="numeric"
              autoComplete="current-password"
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                if (pinError) setPinError(null);
              }}
              placeholder="Enter 4-digit PIN"
              className={`${inputClass} tracking-widest placeholder:tracking-normal`}
            />
          </div>
          <button
            type="submit"
            className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--acc-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--acc-accent-ink)] transition-opacity hover:opacity-90"
          >
            <Unlock className="h-4 w-4" aria-hidden="true" />
            <span>Unlock Panel</span>
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs">
          {pinError && (
            <p role="alert" className="font-medium text-rose-400">
              {pinError}
            </p>
          )}
          <p className="text-[var(--acc-subtle)]">Default demo PIN: {DEFAULT_ADMIN_PIN}</p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="admin-panel"
      aria-label="Owner Panel"
      className="scroll-mt-20 rounded-2xl border border-[var(--acc-accent)] bg-[var(--acc-card)] p-6 text-[var(--acc-text)] sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--acc-border)] pb-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-[var(--acc-text)]">
            Owner Panel
          </h2>
          <p className="mt-1 text-sm text-[var(--acc-muted)]">
            Saves automatically in this browser
            <span className="mx-1.5 text-[var(--acc-subtle)]" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums text-[var(--acc-accent)]">
              {top5Count}/{MAX_TOP_5} Top 5 slots
            </span>
            <span className="mx-1.5 text-[var(--acc-subtle)]" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums">
              Visits: {visits.total} total ({visits.today} today)
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setUnlocked(false);
              setEditingId(null);
            }}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--acc-border-hover)] px-3.5 py-2 text-xs font-medium text-[var(--acc-text)] hover:border-[var(--acc-accent)]"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Lock</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onResetCatalog();
              setEditingId(null);
              setFeedback('Catalog, reviews, theme, and website content reset to defaults.');
              setTop5Warning(null);
            }}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--acc-border-hover)] px-3.5 py-2 text-xs font-medium text-[var(--acc-text)] hover:border-[var(--acc-accent)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close owner panel"
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--acc-card-alt)] border border-[var(--acc-border-hover)] px-3.5 py-2 text-xs font-semibold text-[var(--acc-text)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Owner panel sections"
        className="mt-5 flex flex-wrap gap-2 border-b border-[var(--acc-border)] pb-4"
      >
        {(
          [
            { key: 'products', label: `Products & Top 5 (${products.length})` },
            { key: 'appearance', label: 'Themes & Fonts' },
            { key: 'reviews', label: `Reviews (${reviews.length})` },
            { key: 'content', label: 'Website Content' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            onClick={() => {
              setActiveTab(tab.key);
              setFeedback(null);
            }}
            className={`min-h-9 cursor-pointer rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === tab.key
                ? 'bg-[var(--acc-accent)] text-[var(--acc-accent-ink)]'
                : 'border border-[var(--acc-border-hover)] text-[var(--acc-muted)] hover:text-[var(--acc-text)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {feedback && (
        <p role="status" className="mt-4 text-xs font-semibold text-[var(--acc-primary)]">
          {feedback}
        </p>
      )}

      {activeTab === 'appearance' && (
        <div className="mt-6 space-y-8">
          <div>
            <div className="flex items-center gap-2">
              <Palette className="h-4 w-4 text-[var(--acc-accent)]" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-[var(--acc-accent)]">
                5 Premium Color Themes
              </h3>
            </div>
            <p className="mt-1 text-xs text-[var(--acc-muted)]">
              Changes apply instantly across the entire website and persist in this browser.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {THEME_KEYS.map((key) => {
                const palette = PREMIUM_THEMES[key];
                const selected = themeKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      onChangeTheme(key);
                      setFeedback(`Switched theme to ${palette.label}.`);
                    }}
                    className={`flex cursor-pointer flex-col gap-3 rounded-xl border p-3.5 text-left transition-all ${
                      selected
                        ? 'border-[var(--acc-accent)] ring-1 ring-[var(--acc-accent)]'
                        : 'border-[var(--acc-border-hover)] hover:border-[var(--acc-primary)]'
                    }`}
                    style={{ backgroundColor: palette.bg, color: palette.text }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">{palette.label}</span>
                      {selected && (
                        <Check
                          className="h-4 w-4 shrink-0"
                          style={{ color: palette.primary }}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-5 w-5 rounded-full border border-white/20"
                        style={{ backgroundColor: palette.card }}
                      />
                      <span
                        className="h-5 w-5 rounded-full"
                        style={{ backgroundColor: palette.primary }}
                      />
                      <span
                        className="h-5 w-5 rounded-full"
                        style={{ backgroundColor: palette.accent }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[var(--acc-border)] pt-6">
            <h3 className="text-sm font-semibold text-[var(--acc-accent)]">
              5 Typography Font Styles
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {FONT_KEYS.map((key) => {
                const font = PREMIUM_FONTS[key];
                const selected = fontKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      onChangeFont(key);
                      setFeedback(`Switched font to ${font.label}.`);
                    }}
                    className={`flex cursor-pointer flex-col gap-1.5 rounded-xl border p-3.5 text-left transition-all ${
                      selected
                        ? 'border-[var(--acc-accent)] bg-[var(--acc-card-alt)] ring-1 ring-[var(--acc-accent)]'
                        : 'border-[var(--acc-border-hover)] bg-[var(--acc-card-alt)] hover:border-[var(--acc-primary)]'
                    }`}
                  >
                    <span
                      style={{ fontFamily: font.displayCss }}
                      className="text-base font-bold text-[var(--acc-text)]"
                    >
                      {font.label}
                    </span>
                    <span className="text-[11px] text-[var(--acc-muted)]">{font.sample}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="mt-6 space-y-6">
          <form onSubmit={handleAddReviewSubmit} className="space-y-4">
            <h3 className="text-sm font-semibold text-[var(--acc-accent)]">
              Add Customer Review
            </h3>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="rev-author-input" className="block text-xs font-medium text-[var(--acc-muted)]">
                  Reviewer Name
                </label>
                <input
                  id="rev-author-input"
                  type="text"
                  value={revAuthor}
                  onChange={(e) => {
                    setRevAuthor(e.target.value);
                    if (revError) setRevError(null);
                  }}
                  placeholder="e.g. Gurpreet Singh"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="rev-rating-input" className="block text-xs font-medium text-[var(--acc-muted)]">
                  Star Rating
                </label>
                <select
                  id="rev-rating-input"
                  value={revRating}
                  onChange={(e) => setRevRating(Number(e.target.value))}
                  className={inputClass}
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} Stars
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="rev-text-input" className="block text-xs font-medium text-[var(--acc-muted)]">
                  Comment
                </label>
                <input
                  id="rev-text-input"
                  type="text"
                  value={revText}
                  onChange={(e) => {
                    setRevText(e.target.value);
                    if (revError) setRevError(null);
                  }}
                  placeholder="Genuine SS & SG stock..."
                  className={inputClass}
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--acc-primary)] px-5 py-2 text-xs font-semibold text-[var(--acc-primary-ink)] hover:opacity-90"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add Review</span>
              </button>
              {revError && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {revError}
                </p>
              )}
            </div>
          </form>

          <div className="divide-y divide-[var(--acc-border)] border-t border-[var(--acc-border)]">
            {reviews.map((review) => (
              <div key={review.id} className="flex items-start justify-between gap-3 py-3 text-xs">
                <div className="min-w-0">
                  <p className="font-semibold text-[var(--acc-text)]">
                    {review.author}{' '}
                    <span className="ml-1.5 text-[var(--acc-accent)]">
                      {'★'.repeat(review.rating)}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[var(--acc-muted)]">&ldquo;{review.text}&rdquo;</p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteReview(review.id)}
                  aria-label={`Delete review by ${review.author}`}
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--acc-border-hover)] text-[var(--acc-muted)] hover:border-rose-400 hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'content' && (
        <div className="mt-6 space-y-8">
          <div>
            <h3 className="text-sm font-semibold text-[var(--acc-accent)]">Hero Banner</h3>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="hero-headline-input" className="block text-xs font-medium text-[var(--acc-muted)]">
                  Headline
                </label>
                <input
                  id="hero-headline-input"
                  type="text"
                  value={siteContent.hero.headline}
                  onChange={(e) =>
                    onUpdateSiteContent({
                      ...siteContent,
                      hero: { ...siteContent.hero, headline: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="hero-offer-input" className="block text-xs font-medium text-[var(--acc-muted)]">
                  Offer Line Above Headline
                </label>
                <input
                  id="hero-offer-input"
                  type="text"
                  value={siteContent.hero.offer}
                  onChange={(e) =>
                    onUpdateSiteContent({
                      ...siteContent,
                      hero: { ...siteContent.hero, offer: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--acc-border)] pt-6">
            <h3 className="text-sm font-semibold text-[var(--acc-accent)]">
              About The Cricket Club
            </h3>
            <div className="mt-3 grid gap-4">
              <div>
                <label htmlFor="about-heading-input" className="block text-xs font-medium text-[var(--acc-muted)]">
                  Section Heading
                </label>
                <input
                  id="about-heading-input"
                  type="text"
                  value={siteContent.about.heading}
                  onChange={(e) =>
                    onUpdateSiteContent({
                      ...siteContent,
                      about: { ...siteContent.about, heading: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="about-body-input" className="block text-xs font-medium text-[var(--acc-muted)]">
                  Club Story
                </label>
                <textarea
                  id="about-body-input"
                  rows={3}
                  value={siteContent.about.body}
                  onChange={(e) =>
                    onUpdateSiteContent({
                      ...siteContent,
                      about: { ...siteContent.about, body: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="about-callout-input" className="block text-xs font-medium text-[var(--acc-muted)]">
                  Walk-in Highlight Line
                </label>
                <input
                  id="about-callout-input"
                  type="text"
                  value={siteContent.about.callout}
                  onChange={(e) =>
                    onUpdateSiteContent({
                      ...siteContent,
                      about: { ...siteContent.about, callout: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--acc-border)] pt-6">
            <h3 className="text-sm font-semibold text-[var(--acc-accent)]">Special Offers</h3>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="offers-heading-input" className="block text-xs font-medium text-[var(--acc-muted)]">
                  Section Heading
                </label>
                <input
                  id="offers-heading-input"
                  type="text"
                  value={siteContent.offers.heading}
                  onChange={(e) =>
                    onUpdateSiteContent({
                      ...siteContent,
                      offers: { ...siteContent.offers, heading: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="offers-subheading-input" className="block text-xs font-medium text-[var(--acc-muted)]">
                  Subheading
                </label>
                <input
                  id="offers-subheading-input"
                  type="text"
                  value={siteContent.offers.subheading}
                  onChange={(e) =>
                    onUpdateSiteContent({
                      ...siteContent,
                      offers: { ...siteContent.offers, subheading: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-3">
              {siteContent.offers.items.map((offer, idx) => (
                <div
                  key={offer.id}
                  className="space-y-3 rounded-xl border border-[var(--acc-border)] bg-[var(--acc-card-alt)] p-4"
                >
                  <p className="text-xs font-semibold text-[var(--acc-accent)]">Offer {idx + 1}</p>
                  <div>
                    <label
                      htmlFor={`offer-highlight-${offer.id}`}
                      className="block text-[11px] text-[var(--acc-muted)]"
                    >
                      Highlight Label
                    </label>
                    <input
                      id={`offer-highlight-${offer.id}`}
                      type="text"
                      value={offer.highlight}
                      onChange={(e) => updateOfferField(offer.id, 'highlight', e.target.value)}
                      className={compactInputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`offer-title-${offer.id}`}
                      className="block text-[11px] text-[var(--acc-muted)]"
                    >
                      Title
                    </label>
                    <input
                      id={`offer-title-${offer.id}`}
                      type="text"
                      value={offer.title}
                      onChange={(e) => updateOfferField(offer.id, 'title', e.target.value)}
                      className={compactInputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`offer-desc-${offer.id}`}
                      className="block text-[11px] text-[var(--acc-muted)]"
                    >
                      Description
                    </label>
                    <textarea
                      id={`offer-desc-${offer.id}`}
                      rows={3}
                      value={offer.description}
                      onChange={(e) => updateOfferField(offer.id, 'description', e.target.value)}
                      className={compactInputClass}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'products' && (
        <>
          <form onSubmit={handleAddSubmit} noValidate className="mt-6">
            <h3 className="text-sm font-semibold text-[var(--acc-accent)]">Add New Equipment</h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="lg:col-span-2">
                <label htmlFor="new-product-name" className="block text-xs font-medium text-[var(--acc-muted)]">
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
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="new-product-brand" className="block text-xs font-medium text-[var(--acc-muted)]">
                  Brand
                </label>
                <input
                  id="new-product-brand"
                  type="text"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="SS, SG, MRF"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="new-product-category" className="block text-xs font-medium text-[var(--acc-muted)]">
                  Category
                </label>
                <select
                  id="new-product-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                  className={inputClass}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="new-product-price" className="block text-xs font-medium text-[var(--acc-muted)]">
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
                  className={`${inputClass} tabular-nums`}
                />
              </div>
              <div>
                <label htmlFor="new-product-preset" className="block text-xs font-medium text-[var(--acc-muted)]">
                  Studio Image Preset
                </label>
                <select
                  id="new-product-preset"
                  value={
                    newImages.length === 1 && IMAGE_PRESETS.some((p) => p.src === newImages[0])
                      ? newImages[0]
                      : ''
                  }
                  onChange={(e) => {
                    if (e.target.value) setNewImages([e.target.value]);
                  }}
                  className={inputClass}
                >
                  <option value="">Custom / Uploaded Photos</option>
                  {IMAGE_PRESETS.map((preset) => (
                    <option key={preset.src} value={preset.src}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="new-product-desc" className="block text-xs font-medium text-[var(--acc-muted)]">
                  Short Description (optional)
                </label>
                <input
                  id="new-product-desc"
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Sweet spot, finish, weight, or fit note"
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <label htmlFor="new-product-image-url" className="block text-xs font-medium text-[var(--acc-muted)]">
                  Image URL or Upload up to 4 Photos (max 1.5 MB each)
                </label>
                <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
                  <input
                    id="new-product-image-url"
                    type="text"
                    value={newImages[0]?.startsWith('data:') ? '' : newImages[0] || ''}
                    onChange={(e) => {
                      setNewImages([e.target.value]);
                      if (formError) setFormError(null);
                    }}
                    placeholder={
                      newImages[0]?.startsWith('data:')
                        ? `${newImages.length} uploaded photo(s) ready`
                        : 'https://... or /src/assets/...'
                    }
                    className="min-w-0 flex-1 rounded-lg border border-[var(--acc-border-hover)] bg-[var(--acc-card-alt)] px-3.5 py-2.5 text-xs text-[var(--acc-text)] placeholder:text-[var(--acc-subtle)] focus:border-[var(--acc-primary)] focus:outline-none"
                  />
                  <label className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--acc-border-hover)] bg-[var(--acc-card-alt)] px-4 py-2 text-xs font-medium text-[var(--acc-text)] hover:border-[var(--acc-primary)]">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Upload Photos</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="sr-only"
                      onChange={(e) => {
                        handleMultiFileUpload(
                          e.target.files,
                          (urls) => setNewImages(urls),
                          (err) => setFormError(err || null)
                        );
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>
              </div>
              <div className="flex items-end gap-1.5">
                {newImages.slice(0, 4).map((src, i) =>
                  isValidImageUrl(src) ? (
                    <div
                      key={`${i}-${src.slice(0, 18)}`}
                      className="h-11 w-11 overflow-hidden rounded-lg border border-[var(--acc-border-hover)] bg-[var(--acc-card-alt)]"
                    >
                      <SafeImage src={src} alt={`Preview ${i + 1}`} />
                    </div>
                  ) : null
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--acc-primary)] px-5 py-2 text-sm font-semibold text-[var(--acc-primary-ink)] hover:opacity-90"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add Product</span>
              </button>
              {formError && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {formError}
                </p>
              )}
            </div>
          </form>

          <div className="mt-8 border-t border-[var(--acc-border)] pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[var(--acc-accent)]">
                Catalog Inventory ({products.length})
              </h3>
              {top5Warning && (
                <p role="alert" className="text-xs font-medium text-[var(--acc-accent)]">
                  {top5Warning}
                </p>
              )}
            </div>

            <div className="mt-3 divide-y divide-[var(--acc-border)] border-t border-[var(--acc-border)]">
              {products.map((item) => {
                const isEditing = editingId === item.id;
                return (
                  <div key={item.id} className="py-3.5 text-sm">
                    {isEditing ? (
                      <div className="space-y-3 rounded-xl border border-[var(--acc-border-hover)] bg-[var(--acc-card-alt)] p-4">
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                          <div className="lg:col-span-2">
                            <label className="block text-[11px] text-[var(--acc-muted)]">Name</label>
                            <input
                              type="text"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className={compactInputClass}
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-[var(--acc-muted)]">Brand</label>
                            <input
                              type="text"
                              value={editBrand}
                              onChange={(e) => setEditBrand(e.target.value)}
                              className={compactInputClass}
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-[var(--acc-muted)]">
                              Category
                            </label>
                            <select
                              value={editCategory}
                              onChange={(e) => setEditCategory(e.target.value as Category)}
                              className={compactInputClass}
                            >
                              {CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>
                                  {cat}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-[11px] text-[var(--acc-muted)]">
                              Price (INR)
                            </label>
                            <input
                              type="number"
                              min="1"
                              value={editPrice}
                              onChange={(e) => setEditPrice(e.target.value)}
                              className={`${compactInputClass} tabular-nums`}
                            />
                          </div>
                          <div className="sm:col-span-2 lg:col-span-3">
                            <label className="block text-[11px] text-[var(--acc-muted)]">
                              Description
                            </label>
                            <input
                              type="text"
                              value={editDescription}
                              onChange={(e) => setEditDescription(e.target.value)}
                              className={compactInputClass}
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-[11px] text-[var(--acc-muted)]">
                              Preset Image
                            </label>
                            <select
                              value={
                                editImages.length === 1 &&
                                IMAGE_PRESETS.some((p) => p.src === editImages[0])
                                  ? editImages[0]
                                  : ''
                              }
                              onChange={(e) => {
                                if (e.target.value) setEditImages([e.target.value]);
                              }}
                              className={compactInputClass}
                            >
                              <option value="">Custom / Uploaded Photos</option>
                              {IMAGE_PRESETS.map((preset) => (
                                <option key={preset.src} value={preset.src}>
                                  {preset.label}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-[11px] text-[var(--acc-muted)]">
                              Custom URL or Upload up to 4 Photos
                            </label>
                            <div className="mt-1 flex gap-2">
                              <input
                                type="text"
                                value={editImages[0]?.startsWith('data:') ? '' : editImages[0] || ''}
                                onChange={(e) => setEditImages([e.target.value])}
                                placeholder={
                                  editImages[0]?.startsWith('data:')
                                    ? `${editImages.length} photo(s) uploaded`
                                    : 'Paste image URL'
                                }
                                className="min-w-0 flex-1 rounded-lg border border-[var(--acc-border-hover)] bg-[var(--acc-card)] px-3 py-2 text-xs text-[var(--acc-text)] focus:border-[var(--acc-primary)] focus:outline-none"
                              />
                              <label className="inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[var(--acc-border-hover)] bg-[var(--acc-card)] px-3 text-[11px] font-medium text-[var(--acc-text)] hover:border-[var(--acc-primary)]">
                                <Upload className="h-3 w-3" aria-hidden="true" />
                                <span>Upload</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  multiple
                                  className="sr-only"
                                  onChange={(e) => {
                                    handleMultiFileUpload(
                                      e.target.files,
                                      (urls) => setEditImages(urls),
                                      (err) => setEditError(err || null)
                                    );
                                    e.target.value = '';
                                  }}
                                />
                              </label>
                            </div>
                          </div>
                        </div>

                        {editError && (
                          <p role="alert" className="text-xs font-medium text-rose-400">
                            {editError}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => saveEdit(item.id)}
                            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--acc-primary)] px-4 py-1.5 text-xs font-semibold text-[var(--acc-primary-ink)] hover:opacity-90"
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Save Changes</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--acc-border-hover)] px-4 py-1.5 text-xs font-medium text-[var(--acc-text)]"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <div className="h-11 w-14 shrink-0 overflow-hidden rounded-lg border border-[var(--acc-border)] bg-[var(--acc-card-alt)]">
                            <SafeImage src={item.images[0]} alt={item.name} />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-medium text-[var(--acc-text)]">{item.name}</p>
                            <p className="text-xs text-[var(--acc-muted)]">
                              {item.brand}
                              <span className="mx-1.5 text-[var(--acc-subtle)]" aria-hidden="true">
                                ·
                              </span>
                              {item.category}
                              <span className="mx-1.5 text-[var(--acc-subtle)]" aria-hidden="true">
                                ·
                              </span>
                              <span className="tabular-nums text-[var(--acc-accent)]">
                                {formatInr(item.priceInr)}
                              </span>
                              {item.images.length > 1 && (
                                <span className="ml-1.5 text-[var(--acc-subtle)]">
                                  ({item.images.length} photos)
                                </span>
                              )}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => startEditing(item)}
                            aria-label={`Edit ${item.name}`}
                            className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-lg border border-[var(--acc-border-hover)] px-3 py-1.5 text-xs font-medium text-[var(--acc-text)] hover:border-[var(--acc-primary)]"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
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
                                ? 'bg-[var(--acc-accent)] text-[var(--acc-accent-ink)]'
                                : 'border border-[var(--acc-border-hover)] text-[var(--acc-muted)] hover:border-[var(--acc-accent)] hover:text-[var(--acc-accent)]'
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
                            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--acc-border-hover)] text-[var(--acc-muted)] hover:border-rose-400 hover:text-rose-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </section>
  );
};
