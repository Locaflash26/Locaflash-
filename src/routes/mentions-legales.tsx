import { createFileRoute } from "@tanstack/react-router";
import { company } from "@/data/vehicles";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: "Mentions légales — LocaFlash" },
      {
        name: "description",
        content:
          "Mentions légales du site LocaFlash : éditeur, objet du site, propriété intellectuelle et responsabilité.",
      },
      { property: "og:title", content: "Mentions légales — LocaFlash" },
      {
        property: "og:description",
        content: "Informations légales relatives au site et à son exploitant.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Legal,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl text-primary sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 text-muted-foreground leading-relaxed">{children}</div>
    </section>
  );
}

function Legal() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 text-center hyphens-none lg:px-8">
      <h1 className="text-4xl text-primary text-balance sm:text-5xl">Mentions légales</h1>

      <Section title="1. Éditeur du site">
        <p>
          Nom commercial : {company.name}
          <br />
          Exploitant : {company.owner}
          <br />
          Forme juridique : {company.legalForm}
          <br />
          Adresse : {company.address}
          <br />
          E-mail : {company.email}
          <br />
          Téléphone : {company.phone}
        </p>
      </Section>

      <Section title="2. Objet du site">
        <p>
          Le présent site a pour objet de présenter les véhicules proposés à la location par{" "}
          {company.name}, ainsi que les tarifs et les modalités permettant aux personnes
          intéressées de prendre contact pour une demande de location.
        </p>
        <p>
          Les demandes de réservation sont soumises à confirmation par l'exploitant et, le cas
          échéant, à la conclusion d'un contrat de location.
        </p>
      </Section>

      <Section title="3. Propriété intellectuelle">
        <p>
          Les textes, photographies, éléments graphiques et autres contenus présents sur ce site
          sont protégés par les dispositions légales applicables. Toute utilisation non autorisée
          de contenus appartenant à l'exploitant est interdite.
        </p>
        <p>Les contenus appartenant à des tiers restent la propriété de leurs titulaires respectifs.</p>
      </Section>

      <Section title="4. Responsabilité">
        <p>
          Les informations publiées sur ce site sont fournies à titre informatif. L'exploitant
          s'efforce de maintenir les informations à jour et exactes, notamment concernant les
          véhicules et les tarifs proposés.
        </p>
        <p>
          Les disponibilités, les prix et les caractéristiques des véhicules doivent être confirmés
          lors de la demande de location.
        </p>
      </Section>

      <Section title="5. Contact">
        <p>
          Pour toute question concernant le site ou les services proposés, vous pouvez contacter
          l'exploitant aux coordonnées indiquées dans la présente page.
        </p>
      </Section>
    </div>
  );
}
