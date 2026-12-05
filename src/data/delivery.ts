export type DeliveryTier = {
  label: string;
  maxKm: number | null;
  fee: number | null;
  note?: string;
};

// Frais calculés depuis le centre le plus proche.
export const deliveryCenters = ["Renens", "Vuarrens"] as const;
export const deliveryDistanceDescription =
  "Frais selon la distance depuis notre agence la plus proche. La distance sera calculée depuis notre centre le plus proche : Renens ou Vuarrens.";
export const deliveryTiers: DeliveryTier[] = [
  { label: "0 à 10 km", maxKm: 10, fee: 30 },
  { label: "11 à 25 km", maxKm: 25, fee: 60 },
  { label: "26 à 50 km", maxKm: 50, fee: 110 },
  { label: "51 à 75 km", maxKm: 75, fee: 180 },
  { label: "Plus de 75 km", maxKm: null, fee: null, note: "Sur demande" },
];

export const deliveryFeeFor = (km: number): DeliveryTier => {
  const tier = deliveryTiers.find((t) => t.maxKm !== null && km <= t.maxKm) ?? deliveryTiers.at(-1);
  if (!tier) throw new Error("Aucun tarif de livraison défini");
  return tier;
};
