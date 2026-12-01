import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Palette } from "@/constants/theme";
import { TonOption } from "@/constants/cartConstants";

interface Props {
  options: TonOption[];
  selectedQuantity: string;
  onSelectQuantity: (qty: string) => void;
}

export const ProductStandardQuantityGrid: React.FC<Props> = ({
  options,
  selectedQuantity,
  onSelectQuantity,
}) => {
  return (
    <>
      <Text style={styles.optionsSectionTitle}>Cantidad / Toneladas:</Text>
      <ScrollView
        style={styles.optionsScrollView}
        showsVerticalScrollIndicator={true}
      >
        <View style={styles.optionsGrid}>
          {options.map((opt) => {
            const isSelected = parseInt(selectedQuantity, 10) === opt.fundas;
            return (
              <TouchableOpacity
                key={opt.fundas}
                style={[
                  styles.fixedOptionChip,
                  isSelected && styles.fixedOptionChipSelected,
                ]}
                onPress={() => onSelectQuantity(String(opt.fundas))}
              >
                <Text
                  style={[
                    styles.fixedOptionText,
                    isSelected && styles.fixedOptionTextSelected,
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  optionsSectionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: Palette.primaryDark,
    alignSelf: "flex-start",
    marginBottom: 12,
  },
  optionsScrollView: {
    width: "100%",
    maxHeight: 210,
    marginBottom: 18,
  },
  optionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
    rowGap: 10,
    marginBottom: 18,
  },
  fixedOptionChip: {
    width: "48%",
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F8FAFC",
  },
  fixedOptionChipSelected: {
    backgroundColor: Palette.primaryDark,
    borderColor: Palette.primaryDark,
    shadowColor: Palette.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  fixedOptionText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#475569",
    textAlign: "center",
  },
  fixedOptionTextSelected: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
