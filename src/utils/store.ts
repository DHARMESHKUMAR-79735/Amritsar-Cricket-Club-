import { DEFAULT_ADMIN_PIN, IMAGES, MAX_TOP_5, MAX_UPLOAD_BYTES, SHOP } from '../data/catalog';
import type { CategoryFilter, NewProductInput, Product, ProductSlide } from '../types/store';

export function buildWhatsAppLink(text: string): string {
  return `https://wa.me/${SHOP.phoneRaw}?text=${encodeURIComponent(text)}`;
}

export function buildProductEnquiryLink(
  product: Pick<Product, 'name' | 'brand' | 'priceInr'>
): string {
  return buildWhatsAppLink(
    `Sat Sri Akal Ji! Enquiry for ${product.name} (${product.brand}, ${formatInr(product.priceInr)}) at ${SHOP.name}.`
  );
}

export function formatInr(amount: number): string {
  if (!Number.isFinite(amount)) return '₹0';
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function nextSlideIndex(currentIndex: number, totalSlides: number): number {
  if (totalSlides <= 1) return 0;
  return (currentIndex + 1) % totalSlides;
}

export function prevSlideIndex(currentIndex: number, totalSlides: number): number {
  if (totalSlides <= 1) return 0;
  return (currentIndex - 1 + totalSlides) % totalSlides;
}

export function getProductSlides(product: Product): ProductSlide[] {
  if (product.slides && product.slides.length > 0) {
    return product.slides;
  }
  const fallbackList = product.images.length > 0 ? product.images : [IMAGES.bat];
  return fallbackList.map((src) => ({ src, objectPosition: '50% 50%', scale: 1 }));
}

export function getTopFiveProducts(products: Product[]): Product[] {
  return products.filter((p) => p.isTop5).slice(0, MAX_TOP_5);
}

export function filterProducts(
  products: Product[],
  category: CategoryFilter,
  query = ''
): Product[] {
  const normalizedQuery = query.trim().toLowerCase();
  return products.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.brand.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function isValidImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  if (/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(trimmed)) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function verifyAdminPin(enteredPin: string, expectedPin = DEFAULT_ADMIN_PIN): boolean {
  return enteredPin.trim() === expectedPin;
}

export function validateImageUploadFile(file: { type: string; size: number }): string | null {
  if (!file.type.startsWith('image/')) {
    return 'Please select an image file (JPG, PNG, or WebP).';
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return 'Image is larger than 1.5 MB. Please choose a smaller photo.';
  }
  return null;
}

export interface ProductValidationResult {
  valid: boolean;
  error?: string;
  product?: Omit<Product, 'id' | 'isTop5'>;
}

export function validateProductInput(input: NewProductInput): ProductValidationResult {
  const name = input.name.trim();
  if (!name) {
    return { valid: false, error: 'Enter a product name.' };
  }
  if (name.length < 3) {
    return { valid: false, error: 'Product name must be at least 3 characters.' };
  }

  const parsedPrice = Number(input.priceInr);
  if (!input.priceInr.trim() || !Number.isFinite(parsedPrice) || parsedPrice <= 0) {
    return { valid: false, error: 'Enter a valid price in INR greater than 0.' };
  }

  const brand = input.brand.trim() || 'ACC';
  const description =
    input.description?.trim() || 'Added via Amritsar Cricket Club Admin Dashboard.';

  const chosenImage = input.imageUrl?.trim() || IMAGES.bat;
  if (!isValidImageUrl(chosenImage)) {
    return { valid: false, error: 'Provide a valid image URL, upload an image, or pick a preset.' };
  }

  return {
    valid: true,
    product: {
      name,
      brand,
      category: input.category,
      priceInr: Math.round(parsedPrice),
      description,
      images: [chosenImage],
      slides: [
        { src: chosenImage, objectPosition: '50% 50%', scale: 1, label: 'Primary view' },
        { src: chosenImage, objectPosition: '50% 42%', scale: 1.24, label: 'Close-up detail' },
      ],
    },
  };
}

export function toggleProductTop5(
  products: Product[],
  targetId: string
): { products: Product[]; warning?: string } {
  const target = products.find((p) => p.id === targetId);
  if (!target) return { products };

  if (target.isTop5) {
    return {
      products: products.map((p) => (p.id === targetId ? { ...p, isTop5: false } : p)),
    };
  }

  const currentTopCount = products.filter((p) => p.isTop5).length;
  if (currentTopCount >= MAX_TOP_5) {
    return {
      products,
      warning: `Top 5 is full (${MAX_TOP_5}/${MAX_TOP_5}). Remove one item before featuring another.`,
    };
  }

  return {
    products: products.map((p) => (p.id === targetId ? { ...p, isTop5: true } : p)),
  };
}
