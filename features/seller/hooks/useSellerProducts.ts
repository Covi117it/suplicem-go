import { useCallback, useMemo, useState } from "react";
import { useFocusEffect } from "expo-router";
import { useAlert } from "@/context/alertContext";
import { getProducts } from "@/services/productService";
import { SellerProductItem } from "../utils/productLotUtils";

export const useSellerProducts = () => {
  const [products, setProducts] = useState<SellerProductItem[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { showAlert } = useAlert();

  const loadProducts = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) setRefreshing(true);
        else setLoading(true);

        const res = await getProducts();
        setProducts(res?.products || []);
      } catch (error) {
        console.error("[useSellerProducts] Error al cargar catálogo:", error);
        showAlert({
          message: "No se pudo cargar el catálogo de productos.",
          type: "error",
        });
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [showAlert]
  );

  useFocusEffect(
    useCallback(() => {
      loadProducts(false);
    }, [loadProducts])
  );

  const filteredProducts = useMemo(() => {
    const term = search.toLowerCase().trim();
    if (!term) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        String(p.price).includes(term) ||
        (p.unit || "").toLowerCase().includes(term)
    );
  }, [products, search]);

  return {
    filteredProducts,
    search,
    setSearch,
    loading,
    refreshing,
    onRefresh: () => loadProducts(true),
  };
};
