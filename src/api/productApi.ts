import type { Product } from '../store/products/productsSlice';

export async function getProducts(): Promise<Product[]> {
  try {
    const response = await fetch('https://fakestoreapi.com/products');

    if (!response.ok) throw new Error('Product getting failed');

    const products = await response.json();
    return products;
  } catch (error) {
    console.log(`Error: ${error}`);
    throw error;
  }
}
