export interface ProductImage {
    secure_url: string;
    key: string;
    _id?: string;
  }
  
  export interface ProductVariant {
    _id?: string;
    color?: string;
    size?: string;
    stock: number;
    priceDiff: number;
    images?: ProductImage[];
  }
  
  export interface Product {
    _id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    discount: number;
    finalPrice: number;
    variants: ProductVariant[];
    images: ProductImage[];
    categoryId: string;
    brandId?: string;
    createdBy: string;
    rateAvg: number;
    rateCount: number;
    createdAt: string;
    updatedAt: string;
  }
  
  export interface ProductsResponse {
    message: string;
    data: {
      products: Product[];
    };
  }
  
