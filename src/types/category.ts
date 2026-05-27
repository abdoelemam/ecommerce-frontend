export interface Category {
  _id: string;
  name: string;
  slug: string;
  image?: {
    secure_url: string;
    key: string;
  };
  parentId?: string | { _id: string; name: string; slug: string } | null;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}
