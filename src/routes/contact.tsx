import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, MessageCircle, Instagram } from "lucide-react";
import { company, vehicles } from "@/data/vehicles";
import { DeliveryFees } from "@/components/DeliveryFees";
import { deliveryDistanceDescription } from "@/data/delivery";

type Search = { vehicule?: string | undefined };

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    vehicule: typeof search["vehicule"] === "string" ? search["vehicule"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Nous contacter — LocaFlash" },
      {
        name: "description",
        content:
          "Téléphone, e-mail, horaires et formulaire de demande de location. Notre équipe vous répond sous 30 minutes maximum.",
      },
      { property: "og:title", content: "Nous contacter — LocaFlash" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content: "Demandez votre véhicule en quelques minutes. Réponse sous 30 minutes maximum.",
      },
    ],
  }),
  component: ContactPage,
});

const labelClass = "block text-xs uppercase tracking-[0.16em] text-muted-foreground";

function ContactPage() {
  const { vehicule } = Route.useSearch();
  const selected = vehicles.find((v) => v.id === vehicule);
  const phoneDigits = company.phone.replace(/\s/g, "");
  const text = selected
    ? `Bonjour, je souhaite louer la ${selected.brand} ${selected.model}. Dates souhaitées : `
    : "Bonjour, je souhaite réserver un véhicule. Dates souhaitées : ";
  const whatsappHref = `https://wa.me/${phoneDigits.replace("+", "")}?text=${encodeURIComponent(text)}`;
  const mailHref = `mailto:${company.email}?subject=${encodeURIComponent("Demande de location")}&body=${encodeURIComponent(text)}`;

  const details = [
    { icon: MessageCircle, label: "WhatsApp", value: company.phone, href: whatsappHref },
    { icon: Instagram, label: "Instagram", value: company.instagram, href: company.instagramUrl },
    { icon: Mail, label: "E-mail", value: company.email, href: `mailto:${company.email}` },
    { icon: Phone, label: "Téléphone", value: company.phone, href: `tel:${company.phone.replace(/\s/g, "")}` },
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
      <h1 className="text-4xl text-balance text-primary text-center sm:text-5xl">Nous contacter</h1>
      <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground text-center hyphens-none">
        Une question, une date à réserver ou un véhicule à faire livrer ? Écrivez-nous, nous répondons
        sous 30 minutes maximum.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        {/* Réservation */}
        <div className="space-y-6">
        <div className="surface-card p-6 sm:p-8">
          <h2 className="text-2xl text-primary text-center">Réserver un véhicule</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-center hyphens-none">
            {selected
              ? `Vous souhaitez louer la ${selected.brand} ${selected.model} ? `
              : "Pour réserver, "}
            contactez-nous directement par WhatsApp, sur Instagram ou par e-mail. Indiquez le véhicule,
            les dates et la durée souhaitées : nous vous répondons sous 30 minutes maximum.
          </p>
          <div className="mt-8 grid gap-3">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
              <MessageCircle className="size-4" /> Par WhatsApp
            </a>
            <a
              href={company.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full"
            >
              <Instagram className="size-4" /> Par Instagram
            </a>
            <a href={mailHref} className="btn-primary w-full">
              <Mail className="size-4" /> Par e-mail
            </a>
          </div>
        </div>

        <div className="surface-card p-6 sm:p-8">
          <h2 className="text-2xl text-primary text-center">Tarifs de livraison</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-center hyphens-none">
            Nous livrons le véhicule à l'adresse de votre choix, sur demande. {deliveryDistanceDescription}
          </p>
          <div className="mt-6">
            <DeliveryFees />
          </div>
        </div>
        </div>

        {/* Coordonnées */}
        <div className="space-y-6">
          {details.map((d) => (
            <a
              key={d.label}
              href={d.href}
              {...(d.href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex min-w-0 items-start gap-4 rounded-lg focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4"
            >
              <div className="grid size-10 shrink-0 place-items-center rounded-full ring-1 ring-input">
                <d.icon className="size-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className={labelClass}>{d.label}</p>
                <p className="mt-1 text-sm group-hover:text-primary">{d.value}</p>
              </div>
            </a>
          ))}

          <div className="flex min-w-0 items-start gap-4">
            <div className="grid size-10 shrink-0 place-items-center rounded-full ring-1 ring-input">
              <MapPin className="size-4 text-primary" />
            </div>
            <div className="min-w-0">
              <p className={labelClass}>Horaires - Localisation</p>
              <ul className="mt-2 space-y-1 text-sm">
                {company.hours.map((h) => (
                  <li key={h.label} className="text-foreground">
                    {h.value}
                  </li>
                ))}
                {company.locations.map((loc) => (
                  <li key={loc}>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${loc}, Suisse`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2"
                    >
                      <span className="group-hover:text-primary">{loc}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
