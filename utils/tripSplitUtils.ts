export interface TripSplitLike {
  tripNumber?: string;
  status?: string | null;
  cancellationReason?: string;
  canceledAt?: string;
  updatedAt?: string;
  createdAt?: string;
  isFractional?: boolean;
  parentTripId?: string;
  parentTripNumber?: string;
  splitAt?: string;
  splitReason?: string;
  splitIntoTripIds?: string[];
  splitIntoTripNumbers?: string[];
}

export function isSubTripNumber(tripNumber?: string): boolean {
  if (!tripNumber) return false;
  return /^TRIP-[^-]+-[A-Za-z0-9]+/i.test(tripNumber.trim());
}

export function isTripFractional(tripOrNumber?: TripSplitLike | string | null): boolean {
  if (!tripOrNumber) return false;
  if (typeof tripOrNumber === "string") {
    return isSubTripNumber(tripOrNumber);
  }
  return Boolean(
    tripOrNumber.isFractional ||
      tripOrNumber.parentTripId ||
      tripOrNumber.parentTripNumber ||
      isSubTripNumber(tripOrNumber.tripNumber)
  );
}

export function inferParentTripNumber(tripNumber?: string): string | undefined {
  if (!tripNumber || !isSubTripNumber(tripNumber)) return undefined;
  const trimmed = tripNumber.trim();
  const lastDashIdx = trimmed.lastIndexOf("-");
  if (lastDashIdx <= 0) return undefined;
  return trimmed.slice(0, lastDashIdx);
}

export function getEffectiveTripStatus(trip?: TripSplitLike | null): string {
  if (!trip?.status) return "available";
  if (trip.status === "split") return "split";
  if (trip.status === "canceled") {
    const reason = (trip.cancellationReason || "").toLowerCase();
    if (reason.includes("fraccionad") || reason.includes("dividido en sub-viajes")) {
      return "split";
    }
  }
  return trip.status;
}

export function getTripSplitDetails(trip?: TripSplitLike | null) {
  const effectiveStatus = getEffectiveTripStatus(trip);
  const isSplitParent = effectiveStatus === "split";
  const isFractionalChild = isTripFractional(trip);
  const parentTripNumber =
    trip?.parentTripNumber ||
    (isFractionalChild ? inferParentTripNumber(trip?.tripNumber) : undefined);

  const rawSplitAt = isSplitParent
    ? trip?.splitAt || trip?.canceledAt || trip?.updatedAt || trip?.createdAt
    : isFractionalChild
    ? trip?.splitAt || trip?.createdAt
    : undefined;

  const splitReason =
    trip?.splitReason ||
    (isSplitParent ? trip?.cancellationReason : undefined);

  return {
    effectiveStatus,
    isSplitParent,
    isFractionalChild,
    parentTripNumber,
    splitAt: rawSplitAt,
    splitReason,
    splitIntoTripNumbers: trip?.splitIntoTripNumbers || [],
  };
}
