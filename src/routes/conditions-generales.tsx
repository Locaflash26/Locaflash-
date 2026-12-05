import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/conditions-generales")({
  head: () => ({
    meta: [
      { title: "Conditions générales de location — LocaFlash" },
      {
        name: "description",
        content:
          "Conditions générales de location de véhicules LocaFlash : conditions d'accès, paiement, état des lieux, responsabilité, restitution et litiges.",
      },
      { property: "og:title", content: "Conditions générales de location — LocaFlash" },
      {
        property: "og:description",
        content: "Les règles qui encadrent la location d'un véhicule LocaFlash.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Conditions,
});

function Article({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="text-xl text-primary sm:text-2xl">
        Article {n} — {title}
      </h2>
      <div className="mt-3 space-y-3 text-muted-foreground leading-relaxed">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-inside list-disc space-y-1">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Conditions() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 text-center hyphens-none lg:px-8">
      <h1 className="text-4xl text-primary text-balance sm:text-5xl">
        Conditions générales de location de véhicules
      </h1>

      <Article n={1} title="Objet et application">
        <p>
          Les présentes Conditions générales de location (ci-après « CGL ») régissent la location
          de véhicules automobiles sans chauffeur proposés par le loueur.
        </p>
        <p>Elles complètent le contrat individuel de location signé entre le loueur et le locataire.</p>
        <p>
          Les CGL sont communiquées au locataire avant la conclusion du contrat. Leur acceptation
          est confirmée par la signature du contrat individuel.
        </p>
        <p>
          Les dispositions particulières du contrat individuel prévalent sur les présentes CGL en
          cas de contradiction, sous réserve du droit impératif applicable.
        </p>
      </Article>

      <Article n={2} title="Conditions d'accès à la location">
        <p>Le locataire doit :</p>
        <List
          items={[
            "être âgé d'au moins 18 ans ;",
            "posséder un permis de conduire valable pour la catégorie du véhicule loué ;",
            "satisfaire aux éventuelles exigences relatives à l'ancienneté du permis ;",
            "présenter une pièce d'identité officielle et son permis de conduire ;",
            "fournir des informations exactes et complètes ;",
            "satisfaire aux conditions d'assurance applicables à la location.",
          ]}
        />
        <p>
          Le loueur peut refuser la location lorsqu'une condition légale ou contractuelle n'est pas
          remplie ou lorsqu'un motif légitime le justifie.
        </p>
      </Article>

      <Article n={3} title="Conducteurs autorisés">
        <p>
          Seules les personnes mentionnées dans le contrat individuel et expressément autorisées
          peuvent conduire le véhicule.
        </p>
        <p>
          Le locataire ne peut pas prêter, sous-louer ou mettre le véhicule à disposition d'une
          personne non autorisée.
        </p>
        <p>
          Le locataire demeure responsable de ses propres obligations contractuelles et répond des
          actes des autres conducteurs dans la mesure prévue par le droit applicable et le contrat.
        </p>
      </Article>

      <Article n={4} title="Durée de location">
        <p>
          La durée de location, la date et l'heure de départ, ainsi que la date, l'heure et le lieu
          de restitution sont indiqués dans le contrat individuel.
        </p>
        <p>Le véhicule doit être restitué à l'échéance convenue.</p>
        <p>
          Toute prolongation doit être demandée à l'avance et acceptée expressément par le loueur,
          de préférence par écrit.
        </p>
        <p>En l'absence d'accord, le locataire doit restituer le véhicule à la date prévue.</p>
      </Article>

      <Article n={5} title="Prix et paiement">
        <p>
          Le prix de location et les éventuels frais supplémentaires sont indiqués dans le contrat
          individuel.
        </p>
        <p>
          Le paiement intégral de la location doit être effectué avant la remise des clés et la
          prise en charge du véhicule, selon le moyen de paiement accepté par le loueur.
        </p>
        <p>
          La location ne commence qu'après confirmation du paiement et validation des conditions de
          remise du véhicule.
        </p>
        <p>
          Tout supplément éventuel doit être prévu contractuellement ou reposer sur un fondement
          légal. Les frais applicables doivent être communiqués de manière claire au locataire.
        </p>
        <p>
          En cas de retard de paiement ou de montant impayé, le loueur peut entreprendre les
          démarches autorisées par le droit applicable.
        </p>
      </Article>

      <Article n={6} title="Absence de caution">
        <p>
          Aucune caution ou somme de garantie n'est demandée au locataire au titre de la présente
          politique commerciale.
        </p>
        <p>
          L'absence de caution ne dispense toutefois pas le locataire de ses obligations
          contractuelles.
        </p>
        <p>
          Le locataire peut rester tenu de réparer les dommages dont il est légalement responsable
          ou de payer les frais valablement dus conformément au contrat et au droit applicable.
        </p>
        <p>
          Toute somme réclamée après la location doit être justifiée et accompagnée, lorsque cela
          est pertinent, des documents permettant d'en comprendre le fondement et le calcul.
        </p>
      </Article>

      <Article n={7} title="Remise du véhicule et état des lieux">
        <p>
          Le véhicule est remis au locataire dans un état permettant son utilisation conformément à
          sa destination, sous réserve des défauts signalés.
        </p>
        <p>Un état des lieux est réalisé au départ. Il précise notamment :</p>
        <List
          items={[
            "le kilométrage ;",
            "le niveau de carburant ;",
            "les dommages ou défauts apparents ;",
            "les équipements et accessoires remis ;",
            "les éventuelles observations du locataire.",
          ]}
        />
        <p>Des photographies peuvent compléter l'état des lieux.</p>
        <p>
          Le locataire doit signaler toute anomalie constatée avant le départ. Les dommages
          préexistants consignés lors de la remise ne peuvent pas être imputés au locataire comme
          des dommages nouveaux.
        </p>
      </Article>

      <Article n={8} title="Utilisation du véhicule">
        <p>
          Le locataire s'engage à utiliser le véhicule avec soin, conformément à sa destination et
          aux règles de circulation applicables.
        </p>
        <p>Il lui est notamment interdit :</p>
        <List
          items={[
            "de conduire sous l'influence de l'alcool, de stupéfiants ou de substances altérant l'aptitude à conduire ;",
            "de participer à des courses ou compétitions automobiles ;",
            "d'utiliser le véhicule pour une activité illicite ;",
            "de transporter une charge supérieure aux limites autorisées ;",
            "de modifier le véhicule ou ses équipements sans autorisation ;",
            "de sous-louer le véhicule ou de le confier à un conducteur non autorisé ;",
            "de poursuivre un trajet lorsque le véhicule présente un danger manifeste.",
          ]}
        />
        <p>
          Le locataire doit utiliser le carburant approprié et respecter les consignes de sécurité
          ainsi que les prescriptions du constructeur.
        </p>
      </Article>

      <Article n={9} title="Déplacements à l'étranger">
        <p>
          Les déplacements sont autorisés en Suisse et dans les pays étrangers expressément
          autorisés par le loueur.
        </p>
        <p>
          Avant tout déplacement à l'étranger, le locataire doit vérifier que le pays concerné
          figure parmi les destinations autorisées dans le contrat ou dans une annexe remise avec
          celui-ci.
        </p>
        <p>
          Le locataire doit respecter les règles locales de circulation, les obligations relatives
          aux équipements, les péages et les éventuelles vignettes nécessaires.
        </p>
        <p>
          Aucun déplacement dans un pays non autorisé ne peut être effectué sans accord préalable
          écrit du loueur.
        </p>
      </Article>

      <Article n={10} title="Carburant">
        <p>Le véhicule est remis avec le réservoir plein.</p>
        <p>Le locataire doit restituer le véhicule avec le réservoir plein également.</p>
        <p>
          En cas de restitution avec un niveau de carburant inférieur, les frais de remise à niveau
          peuvent être facturés selon le tarif communiqué au locataire avant la conclusion du
          contrat.
        </p>
        <p>Le loueur doit pouvoir justifier les montants réclamés.</p>
        <p>
          Le locataire doit utiliser le carburant adapté au véhicule. Les dommages résultant d'une
          erreur de carburant sont traités conformément aux règles de responsabilité applicables et
          aux garanties d'assurance.
        </p>
      </Article>

      <Article n={11} title="Entretien, panne et anomalie">
        <p>
          Le locataire doit avertir le loueur dans les meilleurs délais en cas de panne, de voyant
          d'alerte, de bruit anormal ou de défaut susceptible de compromettre la sécurité ou
          d'aggraver un dommage.
        </p>
        <p>
          Il doit interrompre la conduite lorsque celle-ci présente un danger ou risque d'aggraver
          la panne.
        </p>
        <p>
          Sauf urgence justifiée, aucune réparation payante ne doit être entreprise sans l'accord
          préalable du loueur.
        </p>
        <p>
          La répartition des frais dépend notamment de la cause de la panne, des responsabilités
          établies et des garanties applicables.
        </p>
      </Article>

      <Article n={12} title="Accident, dommage et vol">
        <p>
          En cas d'accident, de dommage, de tentative de vol ou de vol, le locataire doit :
        </p>
        <ol className="list-inside list-decimal space-y-1">
          <li>assurer la sécurité des personnes et appeler les secours si nécessaire ;</li>
          <li>prévenir les autorités lorsque la loi ou les circonstances l'exigent ;</li>
          <li>informer immédiatement le loueur ;</li>
          <li>remplir un constat amiable lorsque cela est approprié ;</li>
          <li>recueillir les coordonnées des personnes impliquées et des témoins ;</li>
          <li>transmettre les documents et renseignements utiles au traitement du sinistre ;</li>
          <li>ne pas conclure d'accord d'indemnisation au nom du loueur sans son autorisation.</li>
        </ol>
        <p>
          Le locataire doit prendre les mesures raisonnables pour protéger le véhicule et éviter
          l'aggravation du dommage.
        </p>
      </Article>

      <Article n={13} title="Responsabilité en cas de dommages">
        <p>
          La responsabilité du locataire est déterminée conformément au droit applicable, au contrat
          individuel et aux circonstances du sinistre.
        </p>
        <p>
          Le locataire peut être tenu d'indemniser les dommages dont il répond légalement, notamment
          en cas de violation de ses obligations contractuelles.
        </p>
        <p>
          Les franchises, exclusions d'assurance, frais de réparation ou autres montants réclamés
          doivent reposer sur une disposition contractuelle valable ou un fondement légal.
        </p>
        <p>
          L'absence de couverture par l'assurance ne rend pas automatiquement le locataire
          responsable de l'intégralité du dommage.
        </p>
        <p>Le loueur documente les dommages et justifie les sommes réclamées.</p>
      </Article>

      <Article n={14} title="Amendes, péages et infractions">
        <p>
          Le locataire doit respecter les règles de circulation et de stationnement pendant la durée
          de location.
        </p>
        <p>
          Les amendes et sanctions liées à ses propres infractions sont à sa charge dans la mesure
          prévue par la loi.
        </p>
        <p>
          Si le loueur reçoit une notification d'infraction concernant la période de location, il
          peut transmettre les renseignements nécessaires aux autorités compétentes conformément au
          droit applicable.
        </p>
        <p>
          Les frais administratifs éventuels doivent être clairement prévus au contrat et être
          juridiquement admissibles.
        </p>
        <p>
          Les péages, parkings et vignettes étrangères nécessaires à l'utilisation du véhicule sont
          à la charge du locataire, sauf disposition contraire dans le contrat individuel.
        </p>
      </Article>

      <Article n={15} title="Restitution du véhicule">
        <p>
          Le véhicule doit être restitué à la date, à l'heure et au lieu convenus, avec ses clés,
          documents et accessoires.
        </p>
        <p>
          Le locataire doit rendre le véhicule dans un état correspondant à celui constaté au
          départ, compte tenu de l'usure normale liée à une utilisation conforme.
        </p>
        <p>
          Un état des lieux de retour est effectué lorsque cela est possible. Les dommages nouveaux,
          le kilométrage et le niveau de carburant sont documentés.
        </p>
        <p>Tout dommage ou incident survenu pendant la location doit être signalé au loueur.</p>
        <p>
          Les éventuels frais de nettoyage supplémentaire, de carburant manquant, d'accessoires
          manquants ou de dommages doivent être justifiés et réclamés conformément au contrat et au
          droit applicable.
        </p>
      </Article>

      <Article n={16} title="Retard et non-restitution">
        <p>
          Le locataire doit contacter le loueur dès qu'il sait qu'il risque de restituer le véhicule
          en retard.
        </p>
        <p>Toute prolongation doit être acceptée expressément par le loueur.</p>
        <p>
          En cas de non-restitution, le loueur peut entreprendre les démarches légales nécessaires
          pour récupérer le véhicule et faire valoir ses droits.
        </p>
        <p>
          Les frais de récupération et les éventuels montants supplémentaires doivent être fondés
          sur le contrat ou sur le droit applicable et être justifiés.
        </p>
      </Article>

      <Article n={17} title="Annulation et fin anticipée">
        <p>
          Les modalités d'annulation, de modification et de remboursement sont celles prévues dans
          le contrat individuel.
        </p>
        <p>
          En cas de manquement grave, d'utilisation illicite ou de mise en danger du véhicule, le
          loueur peut prendre les mesures prévues par le contrat et la loi, notamment demander la
          restitution du véhicule.
        </p>
        <p>Les droits impératifs des parties restent réservés.</p>
      </Article>

      <Article n={18} title="Obligations du loueur">
        <p>
          Le loueur s'engage à remettre le véhicule convenu dans un état permettant son utilisation
          conformément à sa destination et à respecter ses obligations légales et contractuelles.
        </p>
        <p>
          Il veille à disposer des assurances légalement requises et des garanties adaptées à
          l'activité de location exercée.
        </p>
        <p>
          Les présentes CGL ne suppriment pas une responsabilité du loueur lorsque son exclusion est
          interdite par le droit applicable.
        </p>
      </Article>

      <Article n={19} title="Données personnelles">
        <p>
          Les données personnelles nécessaires à la demande de location, à la conclusion et à
          l'exécution du contrat sont traitées conformément à la politique de confidentialité du
          loueur et au droit suisse applicable.
        </p>
        <p>
          Elles peuvent être communiquées aux assureurs, garages, autorités ou prestataires
          concernés lorsque cela est nécessaire et juridiquement justifié.
        </p>
        <p>
          Les modalités de traitement et de conservation sont précisées dans la politique de
          confidentialité.
        </p>
      </Article>

      <Article n={20} title="Réclamations et litiges">
        <p>
          Toute réclamation peut être adressée au loueur aux coordonnées figurant sur le contrat
          individuel.
        </p>
        <p>Les parties peuvent rechercher une solution amiable, sans renoncer à leurs droits légaux.</p>
        <p>Le droit suisse est applicable, sous réserve des règles impératives applicables.</p>
        <p>La compétence judiciaire est déterminée conformément aux règles légales applicables.</p>
      </Article>

      <Article n={21} title="Dispositions finales">
        <p>Les présentes CGL complètent le contrat individuel de location.</p>
        <p>
          Toute modification applicable à une location déjà conclue doit respecter les règles
          contractuelles et légales applicables.
        </p>
        <p>
          Si une disposition est déclarée invalide, les autres dispositions demeurent applicables
          dans la mesure permise par le droit.
        </p>
      </Article>

      <p className="mt-14 border-t border-border pt-6 text-sm text-muted-foreground">
        Fin des Conditions générales de location.
      </p>
    </div>
  );
}
