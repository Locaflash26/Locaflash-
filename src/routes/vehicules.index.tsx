import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Search } from "lucide-react";
import { vehicles } from "@/data/vehicles";
import { filterVehiclesByGearbox, gearboxOptions } from "@/data/vehicle-search";
import { VehicleCard } from "@/components/VehicleCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ALL_VALUE = "tous";

export const Route = createFileRoute("/vehicules/")({
  validateSearch: (search: Record<string, unknown>): { boite?: string } =>
    typeof search["boite"] === "string" ? { boite: search["boite"] } : {},
  head: () => ({
    meta: [
      { title: "Nos véhicules — LocaFlash" },
      {
        name: "description",
        content:
          "Découvrez notre sélection de véhicules fiables et entretenus, disponibles à la journée, à la semaine ou au mois. Une gamme variée pour répondre à vos besoins.",
      },
      { property: "og:title", content: "Nos véhicules — LocaFlash" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content: "Coquette et Silver : véhicules fiables à louer à Renens et Vuarrens, à la journée, à la semaine ou au mois.",
      },
    ],
  }),
  component: VehiclesPage,
});

function VehiclesPage() {
  const { boite = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const selectedGearbox = gearboxOptions.some((option) => option.value === boite) ? boite : "";
  const matchingVehicles = filterVehiclesByGearbox(vehicles, selectedGearbox);
  const targetId = selectedGearbox
    ? matchingVehicles[0] ? `vehicle-${matchingVehicles[0].id}` : "gearbox-unavailable"
    : "";

  useEffect(() => {
    if (!targetId) return;
    const target = document.getElementById(targetId);
    target?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    target?.focus({ preventScroll: true });
  }, [targetId]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 text-center hyphens-none lg:px-8 lg:py-24">
      <h1 className="text-4xl text-balance text-primary sm:text-5xl">Nos véhicules</h1>
      <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty">
        Découvrez notre sélection de véhicules fiables et entretenus, disponibles à la journée, à la semaine ou au mois. Une gamme variée pour répondre à vos besoins.
      </p>

      <div className="mx-auto mt-8 max-w-md" data-no-swipe>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 z-10 size-4 -translate-y-1/2 text-primary" aria-hidden="true" />
          <Select
            value={selectedGearbox || ALL_VALUE}
            onValueChange={(value) => {
              void navigate({ search: value === ALL_VALUE ? {} : { boite: value }, resetScroll: false });
            }}
          >
            <SelectTrigger
              aria-label="Rechercher par boîte de vitesses"
              className="h-11 w-full appearance-none rounded-xl border border-primary/70 bg-transparent pl-10 pr-10 text-sm text-primary shadow-none transition-[border-color,box-shadow] duration-300 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/25 data-[state=open]:border-primary data-[state=open]:ring-1 data-[state=open]:ring-primary/25 [&>svg]:text-primary [&>svg]:opacity-100"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="overflow-hidden rounded-xl border border-primary/60 bg-background/80 text-primary shadow-2xl backdrop-blur-xl backdrop-saturate-140">
              <SelectItem value={ALL_VALUE} className="text-muted-foreground focus:bg-primary/12 focus:text-primary data-[state=checked]:text-primary [&>span>svg]:text-primary">
                Tous les véhicules
              </SelectItem>
              {gearboxOptions.map((option) => (
                <SelectItem key={option.value} value={option.value} className="text-muted-foreground focus:bg-primary/12 focus:text-primary data-[state=checked]:text-primary [&>span>svg]:text-primary">
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {selectedGearbox && matchingVehicles.length === 0 && (
        <p id="gearbox-unavailable" tabIndex={-1} role="status" className="mx-auto mt-8 max-w-md scroll-mt-28 rounded-2xl border border-primary bg-transparent px-6 py-8 text-muted-foreground">
          Aucun véhicule automatique disponible pour le moment.
        </p>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {vehicles.map((v) => (
          <div key={v.id} id={`vehicle-${v.id}`} data-testid={`vehicle-${v.id}`} tabIndex={-1} className="scroll-mt-28 rounded-2xl focus:outline-none">
            <VehicleCard vehicle={v} showRequest />
          </div>
        ))}
      </div>
    </div>
  );
}
