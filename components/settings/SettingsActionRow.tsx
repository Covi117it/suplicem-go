import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { SettingsMenuRow } from "./SettingsMenuCard";

export type SettingsActionType =
  | "edit-account"
  | "create-user"
  | "products"
  | "trips"
  | "support";

interface ActionPreset {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBgColor: string;
  title: string;
  subtitle: string;
}

const ACTION_PRESETS: Record<SettingsActionType, ActionPreset> = {
  "edit-account": {
    icon: "person-circle-outline",
    iconColor: "#0F294A",
    iconBgColor: "#E2E8F0",
    title: "Editar Mi Cuenta",
    subtitle: "Actualiza tu nombre, apellido y teléfono",
  },
  "create-user": {
    icon: "person-add-outline",
    iconColor: "#4338CA",
    iconBgColor: "#E0E7FF",
    title: "Crear Usuario",
    subtitle: "Alta directa de cuentas en el servidor",
  },
  products: {
    icon: "cube-outline",
    iconColor: "#B45309",
    iconBgColor: "#FEF3C7",
    title: "Gestión de Productos",
    subtitle: "Catálogo, stock y precios oficiales",
  },
  trips: {
    icon: "bus-outline",
    iconColor: "#0F766E",
    iconBgColor: "#CCFBF1",
    title: "Gestión de Viajes",
    subtitle: "Logística, choferes y despachos",
  },
  support: {
    icon: "headset-outline",
    iconColor: "#166534",
    iconBgColor: "#DCFCE7",
    title: "Soporte y Asistencia",
    subtitle: "Canales de contacto y horarios",
  },
};

export interface SettingsActionRowProps {
  action: SettingsActionType;
  onPress: () => void;
  title?: string;
  subtitle?: string;
  iconColor?: string;
  iconBgColor?: string;
  showChevron?: boolean;
}

export const SettingsActionRow: React.FC<SettingsActionRowProps> = ({
  action,
  onPress,
  title,
  subtitle,
  iconColor,
  iconBgColor,
  showChevron = true,
}) => {
  const preset = ACTION_PRESETS[action];

  return (
    <SettingsMenuRow
      icon={preset.icon}
      iconColor={iconColor ?? preset.iconColor}
      iconBgColor={iconBgColor ?? preset.iconBgColor}
      title={title ?? preset.title}
      subtitle={subtitle ?? preset.subtitle}
      onPress={onPress}
      showChevron={showChevron}
    />
  );
};
