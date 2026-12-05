import { test } from "node:test";
import { deepStrictEqual, strictEqual } from "node:assert";
import { deliveryCenters, deliveryFeeFor, deliveryTiers } from "./delivery";

test("les centres de livraison sont Renens et Vuarrens", () => {
  deepStrictEqual(deliveryCenters, ["Renens", "Vuarrens"]);
});

test("les cinq tranches de livraison sont affichées dans l'ordre", () => {
  deepStrictEqual(
    deliveryTiers.map((t) => t.label),
    ["0 à 10 km", "11 à 25 km", "26 à 50 km", "51 à 75 km", "Plus de 75 km"],
  );
});

test("les frais vont de 30 à 180 CHF selon la distance", () => {
  deepStrictEqual(
    deliveryTiers.map((t) => t.fee),
    [30, 60, 110, 180, null],
  );
});

test("au-delà de 75 km, la livraison est sur demande", () => {
  strictEqual(deliveryTiers.at(-1)?.fee, null);
  strictEqual(deliveryTiers.at(-1)?.note, "Sur demande");
});

test("une livraison à 12 km coûte 60 CHF", () => {
  strictEqual(deliveryFeeFor(12).fee, 60);
});

test("une livraison à 90 km est sur demande", () => {
  strictEqual(deliveryFeeFor(90).note, "Sur demande");
});
