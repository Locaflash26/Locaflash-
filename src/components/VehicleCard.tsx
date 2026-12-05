import { Link } from "@tanstack/react-router";
import { Car } from "lucide-react";
import { formatCHF, pricingFor, type Vehicle } from "@/data/vehicles";

export function PriceGrid({ vehicle }: { vehicle: Vehicle }) {
  const prices = pricingFor(vehicle);
  const rows = [
    { label: "Jour", value: prices.day },
    { label: "Semaine", value: prices.week },
    { label: "Mois", value: prices.month },
  ];

  return (
    <div className="overflow-hidden rounded-2xl ring-1 ring-primary">
      <div className="grid grid-cols-3 divide-x divide-border">
        {rows.map((r) => (
          <div key={r.label} className="min-w-0 px-1 py-3 text-center">
            <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{r.label}</p>
            <p className="mt-1 whitespace-nowrap font-display text-[13px]">{formatCHF(r.value)} / jour</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function VehicleCard({ vehicle, showRequest = false }: { vehicle: Vehicle; showRequest?: boolean }) {
  if (vehicle.comingSoon) {
    return (
      <article className="surface-card h-full overflow-hidden [--color-border:transparent]">
        <div className="grid h-full min-h-64 w-full place-items-center bg-muted/20">
          <div className="px-5 text-center">
            {vehicle.comingSoonLabel && <h3 className="mb-3 text-xl text-primary">{vehicle.comingSoonLabel}</h3>}
            <p className="eyebrow text-primary">À venir</p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="surface-card group overflow-hidden">
      <div className="px-6 pt-6">
        <div className="overflow-hidden rounded-2xl ring-1 ring-border">
          {vehicle.image ? <img
            src={vehicle.image}
            alt={`${vehicle.brand} ${vehicle.model}`}
            loading="lazy"
            width={1600}
            height={1008}
            className="aspect-16/10 w-full object-cover"
          /> : (
            <div className="grid aspect-16/10 w-full place-items-center bg-muted/20">
              <Car className="size-20 text-primary" strokeWidth={1} aria-hidden="true" />
            </div>
          )}
        </div>
      </div>
      <div className="px-6 pb-6 pt-5 text-center hyphens-none">
        <p className="eyebrow">{vehicle.brand} {vehicle.model}</p>
        <h3 className="mt-1 text-2xl">{vehicle.nickname ? `« ${vehicle.nickname} »` : vehicle.model}</h3>
        <p className="mt-2 text-[13px] text-muted-foreground max-[340px]:-mx-3 max-[340px]:px-3 max-[340px]:text-[12px] max-[340px]:tracking-tight">
          {[vehicle.category, vehicle.seats ? `${vehicle.seats} places` : null, vehicle.transmission, vehicle.gears ?? vehicle.fuel].filter(Boolean).join(" · ")}
        </p>

        <div className="mt-5">
          <PriceGrid vehicle={vehicle} />
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/vehicules/$vehicleId"
            params={{ vehicleId: vehicle.id }}
            className="btn-primary flex-1"
          >
            Voir le véhicule
          </Link>
          {showRequest && (
            <Link
              to="/contact"
              search={{ vehicule: vehicle.id }}
              className="btn-primary flex-1"
            >
              Demander une location
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
