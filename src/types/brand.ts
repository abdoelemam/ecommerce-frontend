export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: {
    secure_url: string;
    key: string;
  };
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}
