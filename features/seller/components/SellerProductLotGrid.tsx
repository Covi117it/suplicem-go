import React from "react";
import { Share, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { formatRD } from "@/utils/currencyUtils";
import { SellerProductLot } from "../utils/productLotUtils";

interface Props {
  productName: string;
  unit: string;
  lots: SellerProductLot[];
}

export const SellerProductLotGrid: React.FC<Props> = ({
  productName,
  unit,
  lots,
}) => {
  if (lots.length === 0) return null;

  const handleShareLot = async (lot: SellerProductLot) => {
    Haptics.selectionAsync().catch(() => {});
    const tonsText = lot.tons !== null ? ` (${lot.tons} Ton)` : "";
    const savingsText = lot.hasDiscount ? ` · Ahorro ${lot.savingsPercent}%` : "";
    const message = `${productName} — ${lot.qty.toLocaleString()} ${unit}${tonsText}: ${formatRD(lot.price)}${savingsText}`;

    try {
      await Share.share({ message });
    } catch {
      // Cancelado por el usuario
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.hintRow}>
        <Ionicons name="share-social-outline" size={14} color="#64748B" />
        <Text style={styles.hintText}>
          Toca cualquier lote para compartir la cotización
        </Text>
      </View>

      <View style={styles.grid}>
        {lots.map((lot) => (
          <TouchableOpacity
            key={lot.qty}
            activeOpacity={0.78}
            onPress={() => handleShareLot(lot)}
            style={[styles.card, lot.hasDiscount && styles.cardDiscount]}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.qtyText}>
                {lot.qty.toLocaleString()}{" "}
                <Text style={styles.unitText}>{unit}</Text>
              </Text>
              {lot.hasDiscount ? (
                <View style={styles.savingsBadge}>
                  <Text style={styles.savingsText}>-{lot.savingsPercent}%</Text>
                </View>
              ) : (
                <Ionicons name="share-outline" size={13} color="#94A3B8" />
              )}
            </View>

            <Text style={styles.priceText}>{formatRD(lot.price)}</Text>

            <View style={styles.metaRow}>
              <Text style={styles.tonsText}>
                {lot.tons !== null ? `${lot.tons} Ton` : "—"}
              </Text>
              {lot.hasDiscount && (
                <Text style={styles.effectiveUnitText}>
                  {formatRD(lot.effectiveUnitPrice)}/u
                </Text>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
    backgroundColor: "#F8FAFC",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 10,
  },
  hintRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  hintText: { fontSize: 11, color: "#64748B" },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 8,
  },
  card: {
    width: "48.5%",
    minHeight: 74,
    justifyContent: "space-between",
    backgroundColor: "#ffffff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 10,
  },
  cardDiscount: { borderColor: "#BBF7D0", backgroundColor: "#F0FDF4" },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 4,
  },
  qtyText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0F294A",
    fontVariant: ["tabular-nums"],
  },
  unitText: { fontSize: 11, fontWeight: "500", color: "#64748B" },
  savingsBadge: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
  savingsText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#15803D",
    fontVariant: ["tabular-nums"],
  },
  priceText: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: "700",
    color: "#0F294A",
    fontVariant: ["tabular-nums"],
  },
  metaRow: {
    marginTop: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  tonsText: {
    fontSize: 11,
    color: "#64748B",
    fontVariant: ["tabular-nums"],
  },
  effectiveUnitText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#15803D",
    fontVariant: ["tabular-nums"],
  },
});
