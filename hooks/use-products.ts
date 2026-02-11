import supabase from "@/lib/supabase";
import { Category, Product, ProductWithCategory } from "@/types/database.types";
import { useEffect, useState } from "react";

interface UseProductsResult {
  products: ProductWithCategory[];
  categories: Category[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  getProductById: (id: string) => Promise<Product | null>;
  getProductsByCategory: (categoryId: string) => ProductWithCategory[];
}

export function useProducts(): UseProductsResult {
  const [products, setProducts] = useState<ProductWithCategory[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch categories
      const { data: categoriesData, error: categoriesError } = await supabase
        .from("categories")
        .select("*")
        .order("name");

      if (categoriesError) throw categoriesError;
      setCategories(categoriesData || []);

      // Fetch products with category
      const { data: productsData, error: productsError } = await supabase
        .from("products")
        .select(
          `
          *,
          category:categories(*)
        `,
        )
        .eq("is_available", true)
        .order("name");

      if (productsError) throw productsError;

      const productsWithCategory: ProductWithCategory[] = (
        productsData as {
          id: string;
          name: string;
          description: string | null;
          price: number;
          image_url: string | null;
          category_id: string | null;
          is_available: boolean;
          created_at: string;
          category: Category | null;
        }[]
      ).map((product) => ({
        ...product,
        category: product.category,
      }));

      setProducts(productsWithCategory);
    } catch (err: any) {
      console.error("Error fetching products:", err);
      setError(err.message || "Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getProductById = async (id: string): Promise<Product | null> => {
    try {
      const { data, error } = await supabase
        .from("products")
        .select("*, category:categories(*)")
        .eq("id", id)
        .single();

      if (error) throw error;
      return data;
    } catch (err: any) {
      console.error("Error fetching product:", err);
      return null;
    }
  };

  const getProductsByCategory = (categoryId: string): ProductWithCategory[] => {
    return products.filter((product) => product.category_id === categoryId);
  };

  return {
    products,
    categories,
    loading,
    error,
    refresh: fetchData,
    getProductById,
    getProductsByCategory,
  };
}

export default useProducts;
