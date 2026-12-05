import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarCheck, Receipt, Wrench, Truck, Headset, Gift, ChevronDown } from "lucide-react";
import { company, formatCHF } from "@/data/vehicles";
import { deliveryTiers, deliveryDistanceDescription } from "@/data/delivery";
import { loyaltyTiers, loyaltyRedemptionMinimumRentalDays } from "@/data/loyalty";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LocaFlash — Location de voitures premium en Suisse" },
      {
        name: "description",
        content:
          "Louez un véhicule premium en Suisse à la journée, à la semaine ou au mois. Flotte entretenue, tarifs clairs, réservation par WhatsApp, téléphone ou e-mail.",
      },
      { property: "og:title", content: "LocaFlash — Location de voitures premium en Suisse" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content: "Flotte premium, tarifs transparents, service professionnel à Genève, Lausanne et en Valais.",
      },
    ],
  }),
  component: Home,
});

const durations = [
  {
    label: "À la journée",
    text: "Dès 24 heures, pour un rendez-vous, un week-end ou un imprévu.",
  },
  {
    label: "À la semaine",
    text: "Profitez de votre véhicule pendant sept jours, en toute liberté et simplicité.",
  },
  {
    label: "Au mois",
    text: "30 jours de location : la flexibilité d’un véhicule au quotidien, aussi longtemps que vous en avez besoin.",
  },
];

const advantages = [
  { icon: CalendarCheck, title: "Réservation simple", text: "Par WhatsApp, téléphone ou e-mail, nous répondons sous 30 minutes maximum." },
  { icon: Receipt, title: "Tarifs transparents", text: "Prix affichés jour, semaine et mois. Sans frais cachés." },
  { icon: Wrench, title: "Véhicules entretenus", text: "Contrôle complet et nettoyage avant chaque location." },
  { icon: Headset, title: "Service professionnel", text: "Une équipe disponible pour vous conseiller à chaque étape." },
];

function LoyaltyCard() {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      aria-expanded={open}
      className="text-center hyphens-none"
    >
      <div className="mx-auto grid size-11 place-items-center rounded-full ring-1 ring-primary">
        <Gift className="size-5 text-primary" />
      </div>
      <p className="mt-4 flex items-center justify-center gap-2 font-medium">
        Fidélité récompensée
        <ChevronDown className={`size-4 text-primary transition-transform ${open ? "rotate-180" : ""}`} />
      </p>
      {open ? (
        <div className="mt-2 text-sm leading-relaxed text-muted-foreground">
        <ul className="space-y-1.5">
          {loyaltyTiers.map((t) => (
            <li key={t.label}>
              <span className="text-foreground">{t.label}</span>
              <br />= {t.reward}
            </li>
          ))}
        </ul>
        <p className="mt-3">
          Pour utiliser votre récompense, une location d’au moins une semaine ({loyaltyRedemptionMinimumRentalDays} jours) est nécessaire.
        </p>
        </div>
      ) : (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Plus vous louez, plus vous êtes récompensé. Touchez pour voir les paliers.
        </p>
      )}
    </button>
  );
}

function DeliveryCard() {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      aria-expanded={open}
      className="text-center hyphens-none"
    >
      <div className="mx-auto grid size-11 place-items-center rounded-full ring-1 ring-primary">
        <Truck className="size-5 text-primary" />
      </div>
      <p className="mt-4 flex items-center justify-center gap-2 font-medium">
        Livraison à la demande
        <ChevronDown className={`size-4 text-primary transition-transform ${open ? "rotate-180" : ""}`} />
      </p>
      {open ? (
        <div className="mt-2">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Nous livrons le véhicule à l'adresse de votre choix, sur demande. {deliveryDistanceDescription}
          </p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
            {deliveryTiers.map((t) => (
              <li key={t.label}>
                <span className="text-foreground">{t.label}</span> ={" "}
                {t.fee !== null ? formatCHF(t.fee) : t.note}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Nous livrons le véhicule à l'adresse de votre choix, sur demande. Touchez pour voir les
          frais.
        </p>
      )}
    </button>
  );
}

function Home() {



  return (
    <div className="text-center hyphens-none">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-12 lg:px-8 lg:pt-24">
          <div>
            <div>
              <h1 className="reveal text-primary text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
                {company.name}
              </h1>
              <p className="reveal mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
                Simplifiez vos déplacements avec des véhicules fiables et des formules de location
                adaptées à votre quotidien.
              </p>
              <div className="reveal mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Link to="/vehicules" className="btn-primary">
                  Nos véhicules
                </Link>
                <Link to="/contact" className="btn-primary">
                  Nous contacter
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
        <h2 className="mx-auto max-w-xl text-3xl text-balance text-primary sm:text-4xl">
          La tranquillité d'esprit, à chaque location
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <LoyaltyCard />
          <DeliveryCard />
          {advantages.map((a) => (
            <div key={a.title}>
              <div className="mx-auto grid size-11 place-items-center rounded-full ring-1 ring-input">
                <a.icon className="size-5 text-primary" />
              </div>
              <p className="mt-4 font-medium">{a.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Durations */}
      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
        <h2 className="mx-auto max-w-xl text-3xl text-balance text-primary sm:text-4xl">Un service, trois rythmes</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {durations.map((d) => (
            <div key={d.label} className="surface-card p-6">
              <p className="font-display text-2xl">{d.label}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
        <div className="surface-card px-6 py-14 text-center sm:px-12">
          <h2 className="mx-auto max-w-xl text-3xl text-balance sm:text-4xl">
            Prêt à prendre la route ?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Choisissez votre véhicule, indiquez vos dates, nous nous occupons du reste.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/vehicules" className="btn-primary">
              Découvrir nos véhicules
            </Link>
            <Link to="/contact" className="btn-primary">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
