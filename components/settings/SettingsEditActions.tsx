import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Palette } from "@/constants/theme";

export interface SettingsEditActionsProps {
  isEditing: boolean;
  editLabel: string;
  onEdit: () => void;
  onCancel: () => void;
  onSave: () => void;
  variant?: "tinted" | "outlined";
}

export const SettingsEditActions: React.FC<SettingsEditActionsProps> = ({
  isEditing,
  editLabel,
  onEdit,
  onCancel,
  onSave,
  variant = "tinted",
}) => {
  return (
    <View style={styles.container}>
      {isEditing ? (
        <View style={styles.editingRow}>
          <TouchableOpacity
            style={[styles.actionBtn, styles.cancelBtn]}
            onPress={onCancel}
            activeOpacity={0.8}
          >
            <Text style={styles.cancelBtnText}>Cancelar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionBtn, styles.saveBtn]}
            onPress={onSave}
            activeOpacity={0.8}
          >
            <Text style={styles.saveBtnText}>Guardar</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          style={[
            styles.editToggleBtn,
            variant === "tinted"
              ? styles.editToggleTinted
              : styles.editToggleOutlined,
          ]}
          onPress={onEdit}
          activeOpacity={0.8}
        >
          <Ionicons name="create-outline" size={18} color={Palette.primary} />
          <Text style={styles.editToggleText}>{editLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 14,
  },
  editingRow: {
    flexDirection: "row",
    gap: 10,
    width: "100%",
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelBtn: {
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#475569",
  },
  saveBtn: {
    backgroundColor: Palette.primary,
  },
  saveBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  editToggleBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 13,
    borderRadius: 10,
    borderWidth: 1,
  },
  editToggleTinted: {
    backgroundColor: "#FEE2E2",
    borderColor: "#FCA5A5",
  },
  editToggleOutlined: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E2E8F0",
  },
  editToggleText: {
    fontSize: 14,
    fontWeight: "700",
    color: Palette.primary,
  },
});
