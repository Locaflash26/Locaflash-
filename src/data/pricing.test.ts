import { test } from "node:test";
import { deepStrictEqual } from "node:assert";
import { pricing, pricingFor, vehicles } from "./vehicles";

test("les tarifs par défaut sont 35 / 30 / 25", () => {
  deepStrictEqual(pricing, { day: 35, week: 30, month: 25 });
});

test("Coquette (Renault Twingo) coûte 35 CHF le jour, 30 CHF par jour à la semaine, 25 CHF par jour au mois", () => {
  const coquette = vehicles.find((v) => v.id === "citadine-twingo");
  deepStrictEqual(coquette && pricingFor(coquette), { day: 35, week: 30, month: 25 });
});

test("Silver (Audi) coûte 40 CHF le jour, 35 CHF par jour à la semaine, 25 CHF par jour au mois", () => {
  const silver = vehicles.find((v) => v.id === "audi-silver");
  deepStrictEqual(silver && pricingFor(silver), { day: 40, week: 35, month: 25 });
});
