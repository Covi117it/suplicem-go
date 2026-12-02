import React, { useMemo, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { formatRD } from "@/utils/currencyUtils";
import {
  extractSellerProductLots,
  selectFeaturedSellerLots,
  SellerProductItem,
} from "../utils/productLotUtils";
import { SellerProductLotGrid } from "./SellerProductLotGrid";

interface Props {
  product: SellerProductItem;
}

export const SellerProductCard: React.FC<Props> = ({ product }) => {
  const [expanded, setExpanded] = useState(false);
  const lots = useMemo(() => extractSellerProductLots(product), [product]);
  const featuredLots = useMemo(() => selectFeaturedSellerLots(lots, 3), [lots]);
  const unitLabel = product.unit || "fundas";

  const handleToggle = () => {
    Haptics.selectionAsync().catch(() => {});
    setExpanded((prev) => !prev);
  };

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.thumbBox}>
          {product.imageUrl ? (
            <Image
              source={{ uri: product.imageUrl }}
              style={styles.thumbImage}
              resizeMode="contain"
            />
          ) : (
            <Ionicons name="cube-outline" size={26} color="#94A3B8" />
          )}
        </View>

        <View style={styles.infoCol}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.meta}>
            {unitLabel}
            {product.weightKg ? ` · ${product.weightKg} kg/u` : ""}
          </Text>
          <Text style={styles.unitPrice}>
            {formatRD(product.price)}{" "}
            <Text style={styles.unitPriceSuffix}>/ unidad</Text>
          </Text>
        </View>
      </View>

      {featuredLots.length > 0 && (
        <View style={styles.lotSection}>
          <View style={styles.lotHeader}>
            <Text style={styles.lotTitle}>PRECIOS POR LOTE</Text>
            <TouchableOpacity
              onPress={handleToggle}
              activeOpacity={0.75}
              style={[styles.toggleBtn, expanded && styles.toggleBtnActive]}
              accessibilityRole="button"
              accessibilityState={{ expanded }}
            >
              <Text style={[styles.toggleText, expanded && styles.toggleTextActive]}>
                {expanded ? "Ocultar" : `Ver lotes (${lots.length})`}
              </Text>
              <Ionicons
                name={expanded ? "chevron-up" : "chevron-down"}
                size={14}
                color={expanded ? "#EA580C" : "#475569"}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.chipsRow}>
            {featuredLots.map((lot) => (
              <TouchableOpacity
                key={lot.qty}
                onPress={handleToggle}
                activeOpacity={0.8}
                style={[
                  styles.chip,
                  expanded && styles.chipExpanded,
                  lot.hasDiscount && styles.chipDiscount,
                ]}
              >
                <View style={styles.chipTop}>
                  <Text style={styles.chipQty} numberOfLines={1}>
                    {lot.qty.toLocaleString()} {unitLabel}
                  </Text>
                  {lot.hasDiscount && (
                    <Text style={styles.discountText}>-{lot.savingsPercent}%</Text>
                  )}
                </View>
                <Text style={styles.chipPrice} numberOfLines={1}>
                  {formatRD(lot.price)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {expanded && (
        <SellerProductLotGrid
          productName={product.name}
          unit={unitLabel}
          lots={lots}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 14,
    marginBottom: 14,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  topRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  thumbBox: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    justifyContent: "center",
    padding: 6,
  },
  thumbImage: { width: "100%", height: "100%" },
  infoCol: { flex: 1 },
  name: { fontSize: 16, fontWeight: "700", color: "#0F294A" },
  meta: { fontSize: 12, color: "#64748B", marginTop: 2, fontVariant: ["tabular-nums"] },
  unitPrice: {
    fontSize: 15,
    fontWeight: "700",
    color: "#E31E24",
    marginTop: 4,
    fontVariant: ["tabular-nums"],
  },
  unitPriceSuffix: { fontSize: 12, fontWeight: "500", color: "#64748B" },
  lotSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  lotHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  lotTitle: { fontSize: 11, fontWeight: "700", letterSpacing: 0.6, color: "#64748B" },
  toggleBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    minHeight: 34,
    borderRadius: 8,
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  toggleBtnActive: { backgroundColor: "#FFF7ED", borderColor: "#FDBA74" },
  toggleText: { fontSize: 12, fontWeight: "600", color: "#475569" },
  toggleTextActive: { color: "#EA580C" },
  chipsRow: { flexDirection: "row", gap: 8 },
  chip: {
    flex: 1,
    minHeight: 52,
    justifyContent: "center",
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 7,
  },
  chipExpanded: { borderColor: "#FDBA74", backgroundColor: "#FFFBF5" },
  chipDiscount: { borderColor: "#BBF7D0", backgroundColor: "#F0FDF4" },
  chipTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 2,
  },
  chipQty: { fontSize: 11, fontWeight: "500", color: "#64748B", fontVariant: ["tabular-nums"] },
  discountText: { fontSize: 10, fontWeight: "700", color: "#15803D", fontVariant: ["tabular-nums"] },
  chipPrice: {
    marginTop: 3,
    fontSize: 13,
    fontWeight: "700",
    color: "#0F294A",
    fontVariant: ["tabular-nums"],
  },
});
