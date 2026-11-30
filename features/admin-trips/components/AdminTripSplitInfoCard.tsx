import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { getTripSplitDetails } from "@/utils/tripSplitUtils";

interface Props {
  splitInfo: ReturnType<typeof getTripSplitDetails>;
}

export const AdminTripSplitInfoCard: React.FC<Props> = ({ splitInfo }) => {
  if (!splitInfo.isFractionalChild && !splitInfo.isSplitParent) {
    return null;
  }

  return (
    <View style={styles.splitInfoBox}>
      <Text style={styles.splitInfoTitle}>
        {splitInfo.isSplitParent
          ? "🧩 Viaje Fraccionado (Origen)"
          : "🧩 Información de Fraccionamiento"}
      </Text>
      {splitInfo.isFractionalChild && splitInfo.parentTripNumber && (
        <Text style={styles.splitInfoLine}>
          Fraccionado del viaje:{" "}
          <Text style={styles.splitInfoBold}>{splitInfo.parentTripNumber}</Text>
        </Text>
      )}
      {splitInfo.isSplitParent && (
        <Text style={styles.splitInfoLine}>
          Estado aclarado:{" "}
          <Text style={styles.splitInfoBold}>
            Este viaje fue fraccionado en sub-viajes (no cancelado por fallo)
          </Text>
        </Text>
      )}
      {splitInfo.splitIntoTripNumbers.length > 0 && (
        <Text style={styles.splitInfoLine}>
          Sub-viajes generados:{" "}
          <Text style={styles.splitInfoBold}>
            {splitInfo.splitIntoTripNumbers.join(", ")}
          </Text>
        </Text>
      )}
      {Boolean(splitInfo.splitAt) && (
        <Text style={styles.splitInfoLine}>
          Fecha y hora del fraccionamiento:{" "}
          <Text style={styles.splitInfoBold}>
            {new Date(splitInfo.splitAt!).toLocaleString()}
          </Text>
        </Text>
      )}
      {splitInfo.isSplitParent && Boolean(splitInfo.splitReason) && (
        <Text style={styles.splitInfoSub}>{splitInfo.splitReason}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  splitInfoBox: {
    backgroundColor: "#F5F3FF",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#DDD6FE",
    marginBottom: 16,
  },
  splitInfoTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#5B21B6",
    marginBottom: 6,
  },
  splitInfoLine: {
    fontSize: 13,
    color: "#4C1D95",
    marginBottom: 3,
  },
  splitInfoBold: {
    fontWeight: "700",
    color: "#3B0764",
  },
  splitInfoSub: {
    fontSize: 12,
    color: "#6D28D9",
    marginTop: 4,
    fontStyle: "italic",
  },
});
