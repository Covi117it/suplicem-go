import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ReceiptViewerModal } from "../../admin-orders/components/ReceiptViewerModal";

interface ClientOrderReceiptCardProps {
  order: any;
}

export const ClientOrderReceiptCard: React.FC<ClientOrderReceiptCardProps> = ({
  order,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const receiptUrl = order?.receiptImage;

  return (
    <View style={styles.cardContainer}>
      <View style={styles.headerRow}>
        <View style={styles.iconBadge}>
          <Ionicons name="receipt-outline" size={20} color="#0F294A" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>Comprobante de Pago</Text>
          <Text style={styles.cardSubtitle}>
            {order?.paymentMethod === "credit"
              ? "Pago a Crédito"
              : receiptUrl
              ? "Comprobante de transferencia adjuntado"
              : "Sin comprobante de transferencia adjunto"}
          </Text>
        </View>
      </View>

      {/* Referencia Bancaria si aplica */}
      {Boolean(order?.bankReferenceNumber) && (
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>No. Referencia:</Text>
          <Text style={styles.detailValue}>{order.bankReferenceNumber}</Text>
        </View>
      )}

      {/* Nota / Observación de Pago a Crédito */}
      {order?.paymentMethod === "credit" && Boolean(order?.creditNote) && (
        <View style={styles.creditNoteBox}>
          <View style={styles.creditNoteHeader}>
            <Ionicons name="document-text-outline" size={15} color="#A04A0E" />
            <Text style={styles.creditNoteTitle}>Condición / Observación del Crédito:</Text>
          </View>
          <Text style={styles.creditNoteContent}>{order.creditNote}</Text>
        </View>
      )}

      {/* Si hay comprobante cargado */}
      {Boolean(receiptUrl) && (
        <View style={styles.previewContainer}>
          <TouchableOpacity
            style={styles.imageWrapper}
            onPress={() => setModalVisible(true)}
            activeOpacity={0.85}
          >
            <Image
              source={{ uri: receiptUrl }}
              style={styles.receiptImage}
              resizeMode="cover"
            />
            <View style={styles.zoomOverlay}>
              <Ionicons name="eye-outline" size={16} color="#FFFFFF" />
              <Text style={styles.zoomText}>Ver Imagen</Text>
            </View>
          </TouchableOpacity>
        </View>
      )}

      {!receiptUrl && order?.paymentMethod !== "credit" && (
        <View style={styles.readOnlyNotice}>
          <Ionicons name="information-circle-outline" size={16} color="#64748B" />
          <Text style={styles.readOnlyNoticeText}>
            Este pedido no cuenta con un comprobante de transferencia adjunto.
          </Text>
        </View>
      )}

      {/* Viewer Modal */}
      <ReceiptViewerModal
        visible={modalVisible}
        imageUrl={receiptUrl}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  iconBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F294A",
  },
  cardSubtitle: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
  },
  previewContainer: {
    marginBottom: 4,
  },
  imageWrapper: {
    height: 140,
    borderRadius: 10,
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  receiptImage: {
    width: "100%",
    height: "100%",
  },
  zoomOverlay: {
    position: "absolute",
    bottom: 8,
    right: 8,
    backgroundColor: "rgba(15, 41, 74, 0.75)",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  zoomText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },
  readOnlyNotice: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#F8FAFC",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginTop: 4,
  },
  readOnlyNoticeText: {
    fontSize: 12,
    color: "#64748B",
    flex: 1,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 10,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#475569",
  },
  detailValue: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0F294A",
  },
  creditNoteBox: {
    backgroundColor: "#FFFBEB",
    borderColor: "#FDE68A",
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  creditNoteHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  creditNoteTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#A04A0E",
  },
  creditNoteContent: {
    fontSize: 13,
    color: "#78350F",
    lineHeight: 18,
  },
});
