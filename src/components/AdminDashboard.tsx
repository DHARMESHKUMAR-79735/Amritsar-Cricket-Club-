import React, { useState } from 'react';
import {
  Check,
  Lock,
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
  siteContent: SiteContent;
  products: Product[];
  onUpdateSiteContent: (next: SiteContent) => void;
  onAddProduct: (product: Omit<Product, 'id' | 'isTop5'>) => void;
  onUpdateProduct: (id: string, patch: Partial<Omit<Product, 'id'>>) => void;
  onToggleTop5: (id: string) => string | undefined;
  onDeleteProduct: (id: string) => void;
  onResetCatalog: () => void;
  onClose: () => void;
}

type AdminTab = 'products' | 'content';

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

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  siteContent,
  products,
  onUpdateSiteContent,
  onAddProduct,
  onUpdateProduct,
  onToggleTop5,
  onDeleteProduct,
  onResetCatalog,
  onClose,
}) => {
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('products');

  // Add form state
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('SS');
  const [category, setCategory] = useState<Category>('Bats');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState<string>(IMAGE_PRESETS[0].src);
  const [formError, setFormError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [top5Warning, setTop5Warning] = useState<string | null>(null);

  // Inline product edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editBrand, setEditBrand] = useState('');
  const [editCategory, setEditCategory] = useState<Category>('Bats');
  const [editPrice, setEditPrice] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editImageUrl, setEditImageUrl] = useState('');
  const [editError, setEditError] = useState<string | null>(null);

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

  const handleFileUpload = async (
    file: File | undefined,
    onSuccess: (dataUrl: string) => void,
    onError: (msg: string) => void
  ) => {
    if (!file) return;
    const validationError = validateImageUploadFile(file);
    if (validationError) {
      onError(validationError);
      return;
    }
    try {
      const dataUrl = await readImageAsDataUrl(file);
      onSuccess(dataUrl);
      onError('');
    } catch {
      onError('Failed to load image file. Please try another photo.');
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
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
    setImageUrl(IMAGE_PRESETS[0].src);
  };

  const startEditing = (product: Product) => {
    setEditingId(product.id);
    setEditName(product.name);
    setEditBrand(product.brand);
    setEditCategory(product.category);
    setEditPrice(String(product.priceInr));
    setEditDescription(product.description);
    setEditImageUrl(product.images[0] || IMAGE_PRESETS[0].src);
    setEditError(null);
    setFeedback(null);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditError(null);
  };

  const saveEdit = (id: string) => {
    const result = validateProductInput({
      name: editName,
      brand: editBrand,
      category: editCategory,
      priceInr: editPrice,
      description: editDescription,
      imageUrl: editImageUrl,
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
      images: [editImageUrl.trim()],
      slides: [
        { src: editImageUrl.trim(), objectPosition: '50% 50%', scale: 1, label: 'Primary view' },
        { src: editImageUrl.trim(), objectPosition: '50% 42%', scale: 1.24, label: 'Close-up detail' },
      ],
    });
    setEditingId(null);
    setEditError(null);
    setFeedback(`Updated "${result.product.name}".`);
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

  if (!unlocked) {
    return (
      <section
        id="admin-panel"
        aria-label="Admin Dashboard Lock Screen"
        className="scroll-mt-20 rounded-2xl border border-[#E5B95C]/35 bg-[#121A18] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5B95C]/35 bg-[#0B1110] text-[#E5B95C]">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-[#F4F2EC]">
                Admin Access Locked
              </h2>
              <p className="mt-1 text-sm text-[#9AA6A2]">
                Enter the store owner PIN to edit products, images, Top 5 Picks, and website text.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin panel"
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg bg-[#1F2C29] px-3.5 py-2 text-xs font-semibold text-[#F4F2EC] transition-colors hover:bg-[#2A3B36]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <form onSubmit={handleUnlock} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="w-full sm:max-w-xs">
            <label htmlFor="admin-pin-input" className="block text-xs font-medium text-[#9AA6A2]">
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
              className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm tracking-widest text-[#F4F2EC] placeholder:tracking-normal placeholder:text-[#5F6F6A] focus:border-[#E5B95C] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#E5B95C] px-5 py-2.5 text-sm font-semibold text-[#14120B] transition-colors hover:bg-[#F2CA74]"
          >
            <Unlock className="h-4 w-4" aria-hidden="true" />
            <span>Unlock Dashboard</span>
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs">
          {pinError && (
            <p role="alert" className="font-medium text-rose-300">
              {pinError}
            </p>
          )}
          <p className="text-[#8A9894]">Default demo PIN: {DEFAULT_ADMIN_PIN}</p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="admin-panel"
      aria-label="Admin Dashboard"
      className="scroll-mt-20 rounded-2xl border border-[#E5B95C]/35 bg-[#121A18] p-6 sm:p-8"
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

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setUnlocked(false);
              setEditingId(null);
            }}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[#2A3B36] px-3.5 py-2 text-xs font-medium text-[#D6DBD8] transition-colors hover:border-[#E5B95C]"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Lock</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onResetCatalog();
              setEditingId(null);
              setFeedback('Catalog and website text reset to defaults.');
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

      {/* Section tabs */}
      <div
        role="tablist"
        aria-label="Admin sections"
        className="mt-5 flex flex-wrap gap-2 border-b border-[#22302C] pb-4"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'products'}
          onClick={() => setActiveTab('products')}
          className={`min-h-9 cursor-pointer rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
            activeTab === 'products'
              ? 'bg-[#E5B95C] text-[#14120B]'
              : 'border border-[#2A3B36] text-[#B8C2BE] hover:text-[#F4F2EC]'
          }`}
        >
          Products &amp; Top 5 ({products.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'content'}
          onClick={() => setActiveTab('content')}
          className={`min-h-9 cursor-pointer rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
            activeTab === 'content'
              ? 'bg-[#E5B95C] text-[#14120B]'
              : 'border border-[#2A3B36] text-[#B8C2BE] hover:text-[#F4F2EC]'
          }`}
        >
          Website Content (Hero, About, Offers)
        </button>
      </div>

      {feedback && (
        <p role="status" className="mt-4 text-xs font-medium text-[#34D399]">
          {feedback}
        </p>
      )}

      {activeTab === 'content' ? (
        <div className="mt-6 space-y-8">
          {/* Hero editor */}
          <div>
            <h3 className="text-sm font-semibold text-[#E5B95C]">Hero Banner</h3>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="hero-headline-input" className="block text-xs font-medium text-[#9AA6A2]">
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
                  className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="hero-offer-input" className="block text-xs font-medium text-[#9AA6A2]">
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
                  className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* About editor */}
          <div className="border-t border-[#22302C] pt-6">
            <h3 className="text-sm font-semibold text-[#E5B95C]">About The Cricket Club</h3>
            <div className="mt-3 grid gap-4">
              <div>
                <label htmlFor="about-heading-input" className="block text-xs font-medium text-[#9AA6A2]">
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
                  className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="about-body-input" className="block text-xs font-medium text-[#9AA6A2]">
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
                  className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="about-callout-input" className="block text-xs font-medium text-[#9AA6A2]">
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
                  className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Offers editor */}
          <div className="border-t border-[#22302C] pt-6">
            <h3 className="text-sm font-semibold text-[#E5B95C]">Special Offers</h3>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="offers-heading-input" className="block text-xs font-medium text-[#9AA6A2]">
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
                  className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="offers-subheading-input" className="block text-xs font-medium text-[#9AA6A2]">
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
                  className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-3">
              {siteContent.offers.items.map((offer, idx) => (
                <div
                  key={offer.id}
                  className="space-y-3 rounded-xl border border-[#22302C] bg-[#0E1513] p-4"
                >
                  <p className="text-xs font-semibold text-[#E5B95C]">Offer {idx + 1}</p>
                  <div>
                    <label
                      htmlFor={`offer-highlight-${offer.id}`}
                      className="block text-[11px] text-[#9AA6A2]"
                    >
                      Highlight Label
                    </label>
                    <input
                      id={`offer-highlight-${offer.id}`}
                      type="text"
                      value={offer.highlight}
                      onChange={(e) => updateOfferField(offer.id, 'highlight', e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3 py-2 text-xs text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`offer-title-${offer.id}`}
                      className="block text-[11px] text-[#9AA6A2]"
                    >
                      Title
                    </label>
                    <input
                      id={`offer-title-${offer.id}`}
                      type="text"
                      value={offer.title}
                      onChange={(e) => updateOfferField(offer.id, 'title', e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3 py-2 text-xs text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`offer-desc-${offer.id}`}
                      className="block text-[11px] text-[#9AA6A2]"
                    >
                      Description
                    </label>
                    <textarea
                      id={`offer-desc-${offer.id}`}
                      rows={3}
                      value={offer.description}
                      onChange={(e) => updateOfferField(offer.id, 'description', e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3 py-2 text-xs text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Add new product form */}
          <form onSubmit={handleAddSubmit} noValidate className="mt-6">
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
                  value={IMAGE_PRESETS.some((p) => p.src === imageUrl) ? imageUrl : ''}
                  onChange={(e) => {
                    if (e.target.value) setImageUrl(e.target.value);
                  }}
                  className="mt-1.5 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-sm text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                >
                  <option value="">Custom / Uploaded Image</option>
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
              <div className="sm:col-span-2 lg:col-span-3">
                <label htmlFor="new-product-image-url" className="block text-xs font-medium text-[#9AA6A2]">
                  Image URL or Upload Photo (max 1.5 MB)
                </label>
                <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
                  <input
                    id="new-product-image-url"
                    type="text"
                    value={imageUrl.startsWith('data:') ? '' : imageUrl}
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder={
                      imageUrl.startsWith('data:')
                        ? 'Uploaded image ready — paste URL to replace'
                        : 'https://... or /src/assets/...'
                    }
                    className="min-w-0 flex-1 rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3.5 py-2.5 text-xs text-[#F4F2EC] placeholder:text-[#5F6F6A] focus:border-[#10B981] focus:outline-none"
                  />
                  <label className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#2A3B36] bg-[#16211E] px-4 py-2 text-xs font-medium text-[#E5EAE7] transition-colors hover:border-[#10B981]">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        handleFileUpload(
                          file,
                          (url) => setImageUrl(url),
                          (err) => setFormError(err || null)
                        );
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>
              </div>
              <div className="flex items-end">
                <div className="h-12 w-16 overflow-hidden rounded-lg border border-[#2A3B36] bg-[#0B1110]">
                  {isValidImageUrl(imageUrl) && (
                    <SafeImage src={imageUrl} alt="New product preview" />
                  )}
                </div>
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
            </div>
          </form>

          {/* Inventory list with full edit mode */}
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
              {products.map((item) => {
                const isEditing = editingId === item.id;
                return (
                  <div key={item.id} className="py-3.5 text-sm">
                    {isEditing ? (
                      <div className="space-y-3 rounded-xl border border-[#2A3B36] bg-[#0E1513] p-4">
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                          <div className="lg:col-span-2">
                            <label className="block text-[11px] text-[#9AA6A2]">Name</label>
                            <input
                              type="text"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className="mt-1 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3 py-2 text-xs text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-[#9AA6A2]">Brand</label>
                            <input
                              type="text"
                              value={editBrand}
                              onChange={(e) => setEditBrand(e.target.value)}
                              className="mt-1 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3 py-2 text-xs text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-[#9AA6A2]">Category</label>
                            <select
                              value={editCategory}
                              onChange={(e) => setEditCategory(e.target.value as Category)}
                              className="mt-1 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3 py-2 text-xs text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                            >
                              {CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>
                                  {cat}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-[11px] text-[#9AA6A2]">Price (INR)</label>
                            <input
                              type="number"
                              min="1"
                              value={editPrice}
                              onChange={(e) => setEditPrice(e.target.value)}
                              className="mt-1 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3 py-2 text-xs tabular-nums text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-2 lg:col-span-3">
                            <label className="block text-[11px] text-[#9AA6A2]">Description</label>
                            <input
                              type="text"
                              value={editDescription}
                              onChange={(e) => setEditDescription(e.target.value)}
                              className="mt-1 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3 py-2 text-xs text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-2 lg:col-span-2">
                            <label className="block text-[11px] text-[#9AA6A2]">
                              Preset Image
                            </label>
                            <select
                              value={IMAGE_PRESETS.some((p) => p.src === editImageUrl) ? editImageUrl : ''}
                              onChange={(e) => {
                                if (e.target.value) setEditImageUrl(e.target.value);
                              }}
                              className="mt-1 w-full rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3 py-2 text-xs text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                            >
                              <option value="">Custom / Uploaded Image</option>
                              {IMAGE_PRESETS.map((preset) => (
                                <option key={preset.src} value={preset.src}>
                                  {preset.label}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="sm:col-span-2 lg:col-span-2">
                            <label className="block text-[11px] text-[#9AA6A2]">
                              Custom Image URL or Upload
                            </label>
                            <div className="mt-1 flex gap-2">
                              <input
                                type="text"
                                value={editImageUrl.startsWith('data:') ? '' : editImageUrl}
                                onChange={(e) => setEditImageUrl(e.target.value)}
                                placeholder={
                                  editImageUrl.startsWith('data:')
                                    ? 'Uploaded image ready'
                                    : 'Paste image URL'
                                }
                                className="min-w-0 flex-1 rounded-lg border border-[#2A3B36] bg-[#0B1110] px-3 py-2 text-xs text-[#F4F2EC] focus:border-[#10B981] focus:outline-none"
                              />
                              <label className="inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#2A3B36] bg-[#16211E] px-3 text-[11px] font-medium text-[#E5EAE7] hover:border-[#10B981]">
                                <Upload className="h-3 w-3" aria-hidden="true" />
                                <span>Upload</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="sr-only"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    handleFileUpload(
                                      file,
                                      (url) => setEditImageUrl(url),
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
                          <p role="alert" className="text-xs font-medium text-rose-300">
                            {editError}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => saveEdit(item.id)}
                            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#10B981] px-4 py-1.5 text-xs font-semibold text-[#061A14] hover:bg-[#34D399]"
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Save Changes</span>
                          </button>
                          <button
                            type="button"
                            onClick={cancelEditing}
                            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#2A3B36] px-4 py-1.5 text-xs font-medium text-[#D6DBD8] hover:border-[#E5B95C]"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <div className="h-11 w-14 shrink-0 overflow-hidden rounded-lg border border-[#22302C] bg-[#0B1110]">
                            <SafeImage src={item.images[0]} alt={item.name} />
                          </div>
                          <div className="min-w-0">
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
                              <span className="tabular-nums text-[#E5B95C]">
                                {formatInr(item.priceInr)}
                              </span>
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => startEditing(item)}
                            aria-label={`Edit ${item.name}`}
                            className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-lg border border-[#2A3B36] px-3 py-1.5 text-xs font-medium text-[#D6DBD8] transition-colors hover:border-[#10B981] hover:text-white"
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
