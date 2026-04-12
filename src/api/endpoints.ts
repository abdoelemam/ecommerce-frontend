export const endpoints = {
  auth: {
    login: '/auth/login',
    register: '/auth/signup',
    verifyEmail: '/auth/verify-email',
  },
  users: {
    profile: '/users/profile',
  },
  products: {
    list: '/products',
    details: (id: string) => `/products/${id}`,
  },
  cart: {
    get: '/cart',
    add: '/cart',
    update: (id: string) => `/cart/${id}`,
    remove: (id: string) => `/cart/${id}`,
  },
  orders: {
    create: '/orders',
    list: '/orders',
    details: (id: string) => `/orders/${id}`,
  },
};
