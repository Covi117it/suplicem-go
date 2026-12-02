import React from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSellerProducts } from "../hooks/useSellerProducts";
import { SellerProductCard } from "../components/SellerProductCard";

export const SellerProductsScreen: React.FC = () => {
  const {
    filteredProducts,
    search,
    setSearch,
    loading,
    refreshing,
    onRefresh,
  } = useSellerProducts();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#F97316"
        />
      }
    >
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Catálogo de Productos</Text>
          <Text style={styles.subtitle}>
            Consulta precios unitarios y tarifarios por lote
          </Text>
        </View>
        <View style={styles.readOnlyBadge}>
          <Ionicons name="eye-outline" size={13} color="#475569" />
          <Text style={styles.readOnlyText}>Consulta</Text>
        </View>
      </View>

      <View style={styles.searchWrapper}>
        <Ionicons name="search-outline" size={18} color="#94A3B8" />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar producto o precio..."
          placeholderTextColor="#94A3B8"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {loading ? (
        <View style={styles.centerBox}>
          <ActivityIndicator size="large" color="#F97316" />
          <Text style={styles.helperText}>Cargando catálogo oficial...</Text>
        </View>
      ) : filteredProducts.length === 0 ? (
        <View style={styles.centerBox}>
          <Ionicons name="cube-outline" size={38} color="#CBD5E1" />
          <Text style={styles.helperText}>
            No se encontraron productos disponibles.
          </Text>
        </View>
      ) : (
        filteredProducts.map((product) => (
          <SellerProductCard key={product.id} product={product} />
        ))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  content: { padding: 16, paddingBottom: 80, flexGrow: 1 },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 14,
  },
  title: { fontSize: 20, fontWeight: "700", color: "#0F294A" },
  subtitle: { fontSize: 12, color: "#64748B", marginTop: 2 },
  readOnlyBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: "#E2E8F0",
  },
  readOnlyText: { fontSize: 11, fontWeight: "600", color: "#475569" },
  searchWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 14,
    color: "#0F294A",
  },
  centerBox: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 48,
    gap: 10,
  },
  helperText: { fontSize: 14, color: "#64748B" },
});
