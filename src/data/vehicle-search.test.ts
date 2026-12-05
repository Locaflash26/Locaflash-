import { test } from "node:test";
import { deepStrictEqual } from "node:assert";
import { vehicles } from "./vehicles";
import { filterVehiclesByGearbox } from "./vehicle-search";

test("5 vitesses affiche Coquette", () => {
  deepStrictEqual(filterVehiclesByGearbox(vehicles, "5").map((v) => v.nickname), ["Coquette"]);
});

test("6 vitesses affiche Silver", () => {
  deepStrictEqual(filterVehiclesByGearbox(vehicles, "6").map((v) => v.nickname), ["Silver"]);
});

test("automatique ne propose aucun véhicule à venir", () => {
  deepStrictEqual(filterVehiclesByGearbox(vehicles, "automatique"), []);
});

test("automatique sélectionne une boîte automatique disponible, même à 6 rapports", () => {
  const automatic = { ...vehicles[1]!, id: "automatic-test", transmission: "Automatique" };
  deepStrictEqual(filterVehiclesByGearbox([automatic], "automatique"), [automatic]);
  deepStrictEqual(filterVehiclesByGearbox([automatic], "6"), []);
});

test("tous les véhicules et les valeurs inconnues préservent la liste et son ordre", () => {
  deepStrictEqual(filterVehiclesByGearbox(vehicles, ""), vehicles);
  deepStrictEqual(filterVehiclesByGearbox(vehicles, "inconnu"), vehicles);
});