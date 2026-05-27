/**
 * Format a price with currency symbol.
 * Uses EGP (Egyptian Pound) as the default currency.
 * Supports both English and Arabic locale display.
 */
export const formatPrice = (price: number, locale: 'en' | 'ar' = 'en') => {
  return new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-EG', {
    style: 'currency',
    currency: 'EGP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);
};

/**
 * Format a price without Intl for simpler display (e.g., "150 EGP" or "150 ج.م")
 */
export const formatPriceSimple = (price: number | string, locale: 'en' | 'ar' = 'en'): string => {
  const numPrice = typeof price === 'string' ? parseFloat(price) : price;
  if (isNaN(numPrice)) return locale === 'ar' ? '0 ج.م' : '0 EGP';
  
  const formatted = Number.isInteger(numPrice) ? String(numPrice) : numPrice.toFixed(2);
  
  if (locale === 'ar') {
    return `${formatted} ج.م`;
  }
  return `${formatted} EGP`;
};
