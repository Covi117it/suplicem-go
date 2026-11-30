import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import StatusBadge from "@/components/StatusBadge";
import CheckRender from "@/components/CheckRender";
import CancelTripModal from "./components/CancelTripModal";
import ReassignDriverModal from "./components/ReassignDriverModal";
import AppButton from "@/components/ui/AppButton";
import { DriverTripMap } from "@/components/driver/DriverTripMap";
import { useAdminTripDetail } from "./hooks/useAdminTripDetail";
import { AdminTripDriverCard } from "./components/AdminTripDriverCard";
import { AdminTripOrdersList } from "./components/AdminTripOrdersList";
import { AdminTripTrackingSteps } from "./components/AdminTripTrackingSteps";
import { getTripSplitDetails } from "@/utils/tripSplitUtils";

export const AdminTripDetailScreen: React.FC = () => {
  const {
    trip,
    driverLocation,
    isCancelModalVisible,
    setIsCancelModalVisible,
    cancellationReason,
    setCancellationReason,
    handleCancelTrip,
    handleForceCompleteTrip,
    isTerminalStatus,
    isReassignModalVisible,
    setIsReassignModalVisible,
    availableDrivers,
    loadDrivers,
    handleReassignDriver,
  } = useAdminTripDetail();

  if (!trip) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>No se encontró información del viaje.</Text>
      </View>
    );
  }

  const splitInfo = getTripSplitDetails(trip);

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Detalle del viaje: {trip.tripNumber}</Text>

        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Estado del viaje:</Text>
          <StatusBadge status={splitInfo.effectiveStatus} />
        </View>

        {(splitInfo.isFractionalChild || splitInfo.isSplitParent) && (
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
        )}

        <CheckRender allowed={Boolean(trip.driver)}>
          <AdminTripDriverCard
            driver={trip.driver}
            title={
              splitInfo.effectiveStatus === "canceled"
                ? "Conductor que rechazó / canceló"
                : "Datos del conductor"
            }
            badge={
              splitInfo.effectiveStatus === "canceled"
                ? "⚠️ Cancelado por conductor"
                : undefined
            }
          />
        </CheckRender>

        <AdminTripOrdersList orders={trip.orders || []} />

        {!splitInfo.isSplitParent && <AdminTripTrackingSteps status={splitInfo.effectiveStatus} />}

        {Boolean(trip.comments) && (
          <View style={styles.commentsBox}>
            <Text style={styles.commentsLabel}>Comentarios del viaje:</Text>
            <Text style={styles.commentsText}>{trip.comments}</Text>
          </View>
        )}

        {splitInfo.effectiveStatus !== "split" && Boolean(trip.cancellationReason) && (
          <View style={styles.cancellationBox}>
            <Text style={styles.cancellationLabel}>Motivo de cancelación:</Text>
            <Text style={styles.cancellationText}>{trip.cancellationReason}</Text>
            {Boolean((trip as any).canceledAt) && (
              <Text style={styles.cancellationDateText}>
                Fecha: {new Date((trip as any).canceledAt).toLocaleString()}
              </Text>
            )}
          </View>
        )}

        <DriverTripMap
          location={driverLocation}
          orders={trip.orders || []}
          tripStatus={splitInfo.effectiveStatus}
        />

         {Boolean(trip.deliveryPin) && (
          <View style={styles.pinBox}>
            <Text style={styles.pinLabel}>🔐 PIN de Entrega (Seguridad):</Text>
            <Text style={styles.pinValue}>{trip.deliveryPin}</Text>
          </View>
        )}
        {splitInfo.effectiveStatus !== "completed" && splitInfo.effectiveStatus !== "split" && (
          <View style={styles.actionButtonsContainer}>
            <AppButton
              title="🔄 Reasignar a otro conductor"
              variant="outline"
              onPress={() => {
                loadDrivers();
                setIsReassignModalVisible(true);
              }}
            />
            {splitInfo.effectiveStatus !== "canceled" && (
              <>
                <AppButton
                  title="✅ Completar Entrega Directamente"
                  variant="primary"
                  style={styles.completeButton}
                  onPress={handleForceCompleteTrip}
                />
                <AppButton
                  title="🛑 Cancelar Viaje Definitivamente"
                  variant="danger-outline"
                  style={styles.cancelButton}
                  onPress={() => setIsCancelModalVisible(true)}
                />
              </>
            )}
          </View>
        )}
      </ScrollView>

      <CancelTripModal
        visible={isCancelModalVisible}
        reason={cancellationReason}
        onReasonChange={setCancellationReason}
        onConfirm={handleCancelTrip}
        onCancel={() => {
          setIsCancelModalVisible(false);
          setCancellationReason("");
        }}
      />

      <ReassignDriverModal
        visible={isReassignModalVisible}
        onClose={() => setIsReassignModalVisible(false)}
        drivers={availableDrivers}
        onSelectDriver={handleReassignDriver}
        tripNumber={trip.tripNumber}
      />
    </>
  );
};

export default AdminTripDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff8f3",
  },
  scrollContent: {
    paddingTop: 24,
    paddingHorizontal: 16,
    paddingBottom: 60,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff8f3",
  },
  emptyText: {
    fontSize: 16,
    color: "#6B7280",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 12,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 18,
  },
  statusLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
  },
  commentsBox: {
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 16,
  },
  commentsLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 4,
  },
  commentsText: {
    fontSize: 14,
    color: "#4B5563",
  },
  cancellationBox: {
    backgroundColor: "#FEF2F2",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#FECACA",
    marginBottom: 16,
  },
  cancellationLabel: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#991B1B",
    marginBottom: 4,
  },
  cancellationText: {
    fontSize: 14,
    color: "#7F1D1D",
  },
  cancellationDateText: {
    fontSize: 12,
    color: "#991B1B",
    marginTop: 6,
    fontStyle: "italic",
  },
  cancelButton: {
    marginTop: 0,
  },
  pinBox: {
    backgroundColor: "#F3F4F6",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  pinLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
  pinValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0F294A",
    letterSpacing: 2,
  },
  actionButtonsContainer: {
    gap: 12,
    marginTop: 12,
    marginBottom: 30,
  },
  completeButton: {
    backgroundColor: "#16A34A",
  },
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
