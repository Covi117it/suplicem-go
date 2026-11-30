import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Trip } from "@/types/trips";
import { User } from "@/types/users";

interface Props {
  trip: Trip;
  drivers: User[];
  isEditing: boolean;
  onAssignDriverToTrip?: (trip: Trip) => void;
  onCancelAndResplitTrip?: (trip: Trip) => void;
}

export const OrderTripItemRow: React.FC<Props> = ({
  trip,
  drivers,
  isEditing,
  onAssignDriverToTrip,
  onCancelAndResplitTrip,
}) => {
  const assignedDriver = (drivers || []).find((d) => d.uid === trip.assignedDriverId);
  const isAssignable =
    trip.status === "available" ||
    trip.status === "assigned" ||
    trip.status === "accepted" ||
    trip.status === "canceled";
  const canResplit = trip.status === "available" || trip.status === "assigned";

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case "assigned":
        return { label: "Asignado", color: "#D97706", bg: "#FEF3C7" };
      case "accepted":
        return { label: "Aceptado", color: "#166534", bg: "#DCFCE7" };
      case "started":
      case "in_progress":
        return { label: "En Camino", color: "#2563EB", bg: "#DBEAFE" };
      case "completed":
        return { label: "Entregado", color: "#15803D", bg: "#F0FDF4" };
      case "split":
        return { label: "Viaje Fraccionado", color: "#7C3AED", bg: "#F5F3FF" };
      case "canceled":
        return { label: "Cancelado", color: "#DC2626", bg: "#FEE2E2" };
      case "available":
      default:
        return { label: "Disponible", color: "#475569", bg: "#F1F5F9" };
    }
  };

  const badge = getStatusBadge(trip.status);

  return (
    <View style={styles.tripItem}>
      <View style={styles.tripItemHeader}>
        <Text style={styles.tripNumber}>🚚 {trip.tripNumber}</Text>
        <View style={[styles.statusBadge, { backgroundColor: badge.bg }]}>
          <Text style={[styles.statusBadgeText, { color: badge.color }]}>
            {badge.label}
          </Text>
        </View>
      </View>
      <Text style={styles.tripDetails}>
        Carga: <Text style={styles.bold}>{trip.totalTons} t</Text>
        {assignedDriver
          ? ` • [${assignedDriver.driverCode || "COND"}] ${assignedDriver.names} ${assignedDriver.lastNames}`
          : trip.assignedDriverId
          ? " • Conductor asignado"
          : " • Sin conductor"}
      </Text>

      {isEditing && isAssignable && (
        <View style={styles.tripActionsRow}>
          {onAssignDriverToTrip && (
            <TouchableOpacity
              style={styles.actionBtnSmall}
              onPress={() => onAssignDriverToTrip(trip)}
              activeOpacity={0.7}
            >
              <Ionicons name="person-outline" size={13} color="#0F294A" />
              <Text style={styles.actionBtnText}>
                {trip.status === "canceled"
                  ? "Reasignar Conductor"
                  : trip.assignedDriverId
                  ? "Cambiar Conductor"
                  : "Asignar Conductor"}
              </Text>
            </TouchableOpacity>
          )}
          {canResplit && onCancelAndResplitTrip && (
            <TouchableOpacity
              style={[styles.actionBtnSmall, styles.actionBtnDanger]}
              onPress={() => onCancelAndResplitTrip(trip)}
              activeOpacity={0.7}
            >
              <Ionicons name="cut-outline" size={13} color="#DC2626" />
              <Text style={[styles.actionBtnText, { color: "#DC2626" }]}>
                Dividir / Fraccionar
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  tripItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 6,
    padding: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 6,
  },
  tripItemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tripNumber: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0F294A",
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: "700",
  },
  tripDetails: {
    fontSize: 12,
    color: "#475569",
    marginTop: 2,
  },
  bold: {
    fontWeight: "700",
  },
  tripActionsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  actionBtnSmall: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  actionBtnDanger: {
    backgroundColor: "#FEF2F2",
    borderColor: "#FECACA",
  },
  actionBtnText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#0F294A",
  },
});
