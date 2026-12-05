import type { Vehicle } from "./vehicles";

export const gearboxOptions = [
  { value: "5", label: "5 vitesses" },
  { value: "6", label: "6 vitesses" },
  { value: "automatique", label: "Automatique" },
] as const;

export function filterVehiclesByGearbox(fleet: Vehicle[], gearbox: string) {
  if (!gearboxOptions.some((option) => option.value === gearbox)) return fleet;
  return fleet.filter((vehicle) => {
    if (vehicle.comingSoon) return false;
    if (gearbox === "automatique") return vehicle.transmission === "Automatique";
    return vehicle.transmission === "Manuelle" && vehicle.gears === `${gearbox} vitesses`;
  });
}