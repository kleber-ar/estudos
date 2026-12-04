import { products } from "@/data/products";
import type { Product } from "@/types/product";

export const getAllProducts = async (): Promise<Product[]> => {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return products;
};
