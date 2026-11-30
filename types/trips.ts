import { Order } from "./orders";

export type TripStatus =
  | "available"
  | "assigned"
  | "accepted"
  | "started"
  | "in_progress"
  | "completed"
  | "canceled"
  | "split";

export interface Trip {
  id: string;
  tripNumber: string;
  orderIds?: string[];
  orders?: Order[];
  totalTons: number;
  status?: TripStatus | string;
  assignedDriverId?: string;
  driverId?: string;
  driver?: any;
  comments?: string;
  createdAt: string;
  updatedAt?: string;
  acceptedAt?: string;
  canceledAt?: string;
  cancellationReason?: string;
  deliveryPin?: string;
  isFractional?: boolean;
  parentTripId?: string;
  parentTripNumber?: string;
  splitAt?: string;
  splitReason?: string;
  splitIntoTripIds?: string[];
  splitIntoTripNumbers?: string[];
}
