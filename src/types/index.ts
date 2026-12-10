// src/types/index.ts
export type Category = {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  createdAt: Date;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  details: string | null;
  isBestseller: boolean;
  categoryId: string;
  createdAt: Date;
  updatedAt: Date;
};
