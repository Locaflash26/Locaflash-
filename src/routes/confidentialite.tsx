import { createFileRoute } from "@tanstack/react-router";
import { company } from "@/data/vehicles";

export const Route = createFileRoute("/confidentialite")({
  head: () => ({
    meta: [
      { title: "Politique de confidentialité — LocaFlash" },
      { name: "description", content: "Comment LocaFlash traite vos données personnelles lors de vos demandes de location." },
      { property: "og:title", content: "Politique de confidentialité — LocaFlash" },
      { property: "og:description", content: "Comment LocaFlash traite vos données personnelles." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl text-primary sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 text-muted-foreground leading-relaxed">{children}</div>
    </section>
  );
}

function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 text-center hyphens-none lg:px-8">
      <h1 className="text-4xl text-primary text-balance sm:text-5xl">Politique de confidentialité</h1>

      <Section title="1. Responsable du traitement">
        <p>Le responsable du traitement des données personnelles est :</p>
        <p>
          Entreprise : {company.name}
          <br />
          Adresse : {company.address}
          <br />
          E-mail : {company.email}
        </p>
      </Section>

      <Section title="2. Données personnelles collectées">
        <p>Le présent site permet aux visiteurs de consulter les véhicules proposés à la location et de contacter l'entreprise par WhatsApp ou par e-mail.</p>
        <p>Lorsque vous nous contactez, nous pouvons traiter les données que vous communiquez volontairement, notamment votre nom, votre adresse e-mail, votre numéro de téléphone ainsi que les informations relatives à votre demande de location.</p>
      </Section>

      <Section title="3. Finalités du traitement">
        <p>Les données personnelles sont utilisées exclusivement dans le cadre de notre activité, notamment pour :</p>
        <ul className="list-inside list-disc space-y-1">
          <li>répondre aux demandes de renseignements ;</li>
          <li>communiquer avec les personnes intéressées par une location ;</li>
          <li>préparer et gérer les demandes de réservation ;</li>
          <li>assurer le suivi des échanges et, le cas échéant, de la relation contractuelle.</li>
        </ul>
      </Section>

      <Section title="4. Communication par WhatsApp et e-mail">
        <p>Si vous nous contactez par WhatsApp ou par e-mail, les informations que vous transmettez sont utilisées pour traiter votre demande.</p>
        <p>WhatsApp et les fournisseurs de messagerie concernés peuvent traiter certaines données conformément à leurs propres conditions et politiques de confidentialité.</p>
        <p>Nous vous recommandons de ne pas transmettre de données sensibles ou de documents personnels non nécessaires lors d'un premier contact.</p>
      </Section>

      <Section title="5. Hébergement du site">
        <p>Le site est créé et hébergé au moyen de la plateforme Lovable. Des données techniques nécessaires au fonctionnement, à la sécurité et à la maintenance du site peuvent être traitées par les prestataires concernés.</p>
        <p>Pour plus d'informations sur le traitement des données par Lovable, veuillez consulter sa politique de confidentialité officielle.</p>
      </Section>

      <Section title="6. Cookies et statistiques">
        <p>Le site n'utilise pas, à notre connaissance, d'outil de statistiques tel que Google Analytics.</p>
        <p>Des cookies ou des données techniques peuvent toutefois être utilisés par la plateforme d'hébergement ou par certains services intégrés nécessaires au fonctionnement du site.</p>
        <p>Cette section sera adaptée si de nouveaux outils ou services sont ajoutés.</p>
      </Section>

      <Section title="7. Communication à des tiers">
        <p>Les données personnelles ne sont pas vendues à des tiers.</p>
        <p>Elles peuvent être communiquées aux prestataires techniques concernés dans la mesure nécessaire au fonctionnement du site et à la gestion des demandes, ou lorsque la loi l'exige.</p>
      </Section>

      <Section title="8. Durée de conservation">
        <p>Les données sont conservées uniquement pendant la durée nécessaire au traitement des demandes et à la gestion de la relation avec les clients, sous réserve des obligations légales de conservation applicables.</p>
      </Section>

      <Section title="9. Sécurité des données">
        <p>Nous prenons des mesures appropriées pour protéger les données personnelles contre les accès non autorisés, la perte, l'utilisation abusive ou la divulgation.</p>
      </Section>

      <Section title="10. Vos droits">
        <p>Conformément au droit suisse applicable en matière de protection des données, vous pouvez, selon les conditions légales, demander des renseignements sur les données personnelles vous concernant, leur rectification ou leur suppression.</p>
        <p>Pour toute question ou demande relative à vos données personnelles, vous pouvez nous contacter à l'adresse suivante : {company.email}.</p>
      </Section>

      <Section title="11. Modifications">
        <p>Cette politique de confidentialité peut être modifiée afin de refléter les évolutions du site, de nos services ou des exigences légales.</p>
        <p>Dernière mise à jour : 7 novembre 2026</p>
      </Section>
    </div>
  );
}
