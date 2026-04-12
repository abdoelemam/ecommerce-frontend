export const formatPrice = (price: number, currency: string = 'EGP') => {
  return new Intl.NumberFormat('en-EG', {
    style: 'currency',
    currency,
  }).format(price);
};
