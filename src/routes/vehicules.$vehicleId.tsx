import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Car } from "lucide-react";
import { findVehicle } from "@/data/vehicles";
import { PriceGrid } from "@/components/VehicleCard";
import { DeliveryFees } from "@/components/DeliveryFees";
import { deliveryDistanceDescription } from "@/data/delivery";

export const Route = createFileRoute("/vehicules/$vehicleId")({
  loader: ({ params }) => {
    const vehicle = findVehicle(params.vehicleId);
    if (!vehicle || vehicle.comingSoon) throw notFound();
    return { brand: vehicle.brand, model: vehicle.model, description: vehicle.description };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Véhicule indisponible — LocaFlash" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.brand} ${loaderData.model} — LocaFlash`;
    const image = findVehicle(params.vehicleId)?.image;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:description", content: loaderData.description },
        ...(image?.startsWith("https://") ? [
          { property: "og:image", content: image },
          { name: "twitter:image", content: image },
        ] : []),
      ],
    };
  },
  component: VehicleDetail,
});

function VehicleDetail() {
  const { vehicleId } = Route.useParams();
  const vehicle = findVehicle(vehicleId);
  const [active, setActive] = useState(0);
  if (!vehicle || vehicle.comingSoon) throw notFound();

  const specs = [
    { label: "Catégorie", value: vehicle.category },
    { label: "Places", value: vehicle.seats ? `${vehicle.seats}` : undefined },
    { label: "Transmission", value: vehicle.transmission },
    { label: "Motorisation", value: vehicle.fuel },
    { label: "Puissance", value: vehicle.power },
    { label: "Boîte de vitesses", value: vehicle.gears ?? vehicle.transmission },
  ].filter((spec) => spec.value);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8 lg:py-20">
      <Link to="/vehicules" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Retour à la flotte
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-3xl ring-1 ring-primary">
            {vehicle.image ? <img
              src={vehicle.gallery[active]}
              alt={`${vehicle.brand} ${vehicle.model}`}
              width={1600}
              height={1008}
              className={`aspect-16/10 w-full ${vehicle.uncroppedImages?.includes(vehicle.gallery[active] ?? "") ? "object-contain" : "object-cover"}`}
            /> : (
              <div className="grid aspect-16/10 place-items-center bg-muted/20">
                <Car className="size-24 text-primary" strokeWidth={1} aria-hidden="true" />
              </div>
            )}
          </div>
          <div className="mt-3 grid grid-cols-4 gap-3">
            {vehicle.gallery.map((src, i) => (
              <button
                key={src + i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Photo ${i + 1}`}
                className={`overflow-hidden rounded-xl ring-1 ring-primary transition-opacity duration-300 ${
                  i === active ? "" : "opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  width={1600}
                  height={1008}
                  className={`aspect-16/10 w-full ${vehicle.uncroppedImages?.includes(src) ? "object-contain" : "object-cover"}`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="text-center hyphens-none">
          <p className="eyebrow">{vehicle.brand} {vehicle.model}</p>
          <h1 className="mt-2 text-3xl text-balance sm:text-4xl">{vehicle.nickname ? `« ${vehicle.nickname} »` : vehicle.model}</h1>
          <div className="mt-5 space-y-4">
            {vehicle.description.split("\n\n").map((para, i) =>
              i === 0 ? (
                <p key={i} className="font-display text-lg italic text-primary text-pretty">{para}</p>
              ) : (
                <p key={i} className="text-sm leading-relaxed text-muted-foreground text-pretty">{para}</p>
              ),
            )}
          </div>

          <div className="mt-8">
            <p className="eyebrow">Tarifs</p>
            <div className="mt-3">
              <PriceGrid vehicle={vehicle} />
            </div>
          </div>

          <div className="mt-8">
            <p className="eyebrow">Caractéristiques</p>
            <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {specs.map((s) => (
                <div key={s.label} className="border-b border-border pb-2">
                  <dt className="text-xs text-muted-foreground">{s.label}</dt>
                  <dd className="mt-0.5">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {vehicle.features.length > 0 && <div className="mt-8">
            <p className="eyebrow">Équipements et options</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {vehicle.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>}

          <div className="surface-card mt-8 p-5 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Informations utiles</p>
            <ul className="mt-2 space-y-1.5 leading-relaxed">
              <li>Sans caution</li>
              <li>Kilométrage illimité</li>
              <li>Interdiction de quitter la Suisse</li>
              <li>À rendre avec le plein</li>
            </ul>
            <p className="mt-5 font-medium text-foreground">Tarifs de livraison</p>
            <p className="mt-1 leading-relaxed">
              Livraison possible à l'adresse de votre choix, sur demande. {deliveryDistanceDescription}
            </p>
            <div className="mt-3">
              <DeliveryFees />
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/contact" search={{ vehicule: vehicle.id }} className="btn-primary">
              Réserver {vehicle.nickname ?? vehicle.model}
            </Link>
            <Link to="/vehicules" className="btn-outline">
              Voir d'autres véhicules
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
