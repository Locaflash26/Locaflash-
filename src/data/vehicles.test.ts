import { test } from "node:test";
import { deepStrictEqual, strictEqual } from "node:assert";
import { company, vehicles } from "./vehicles";
import silverTrunk from "@/assets/silver-trunk-near.jpg.asset.json";

test("Coquette et Silver sont disponibles à la location", () => {
  deepStrictEqual(vehicles.filter((v) => !v.comingSoon).map((v) => v.nickname), ["Coquette", "Silver"]);
});

test("les véhicules autres que Coquette et Silver sont à venir", () => {
  strictEqual(vehicles[0]?.comingSoon, false);
  strictEqual(
    vehicles.slice(2).every((v) => v.comingSoon),
    true,
  );
});

test("Yaris et Jazz sont placés juste après les véhicules disponibles", () => {
  deepStrictEqual(vehicles.map((v) => v.id).slice(0, 4), [
    "citadine-twingo",
    "audi-silver",
    "toyota-yaris",
    "honda-jazz",
  ]);
});

test("Toyota Yaris est à venir", () => {
  strictEqual(vehicles.find((v) => v.brand === "Toyota" && v.model === "Yaris")?.comingSoon, true);
});
test("Honda Jazz est à venir", () => {
  strictEqual(vehicles.find((v) => v.brand === "Honda" && v.model === "Jazz")?.comingSoon, true);
});

test("Silver est une Audi A3 2.0 FSI Ambition", () => {
  const silver = vehicles.find((v) => v.nickname === "Silver");
  strictEqual(silver?.brand, "Audi");
  strictEqual(silver?.model, "A3 2.0 FSI Ambition");
});

test("Silver a une boîte manuelle", () => {
  strictEqual(vehicles.find((v) => v.nickname === "Silver")?.transmission, "Manuelle");
});

test("Silver possède une boîte 6 vitesses", () => {
  strictEqual(vehicles.find((v) => v.nickname === "Silver")?.gears, "6 vitesses");
});

test("Silver a une traction avant", () => {
  strictEqual(vehicles.find((v) => v.nickname === "Silver")?.drivetrain, "Traction avant");
});

test("Silver roule à l'essence", () => {
  strictEqual(vehicles.find((v) => v.nickname === "Silver")?.fuel, "Essence");
});

test("Silver affiche uniquement une puissance de 150 PS", () => {
  strictEqual(vehicles.find((v) => v.nickname === "Silver")?.power, "150 PS");
});

test("Silver dispose de cinq places", () => {
  strictEqual(vehicles.find((v) => v.nickname === "Silver")?.seats, 5);
});

test("la consommation de Silver n'est plus affichée", () => {
  strictEqual(vehicles.find((v) => v.nickname === "Silver")?.consumption, undefined);
});

test("Silver a une photo principale et quatre photos en galerie", () => {
  const silver = vehicles.find((v) => v.nickname === "Silver");
  strictEqual((silver?.image.length ?? 0) > 0, true);
  strictEqual(silver?.gallery.length, 4);
  strictEqual(silver?.gallery[0], silver?.image);
  strictEqual(silver?.gallery.every((src) => src.length > 0), true);
});

test("la photo du coffre de Silver est en dernière position et remplit le cadre", () => {
  const silver = vehicles.find((v) => v.nickname === "Silver");
  strictEqual(silver?.gallery.at(-1), silverTrunk.url);
  deepStrictEqual(silver?.uncroppedImages ?? [], []);
});

test("Silver est une compacte", () => {
  strictEqual(vehicles.find((v) => v.nickname === "Silver")?.category, "Compacte");
});

test("Silver possède les équipements de Coquette sans toit ouvrant, plus les sièges avant chauffants", () => {
  const silver = vehicles.find((v) => v.id === "audi-silver");
  const coquette = vehicles.find((v) => v.id === "citadine-twingo");
  strictEqual(silver?.features.length, 7);
  deepStrictEqual(silver?.features.filter((feature) => !feature.includes("Sièges")), coquette?.features.filter((feature) => !feature.includes("Toit ouvrant")));
  strictEqual(silver?.features.includes("🔥 Sièges avant chauffants"), true);
});

test("Silver possède le Tempomat", () => {
  strictEqual(vehicles.find((v) => v.id === "audi-silver")?.features.some((feature) => feature.includes("Tempomat")), true);
});

test("Silver ne possède pas de toit ouvrant", () => {
  strictEqual(vehicles.find((v) => v.id === "audi-silver")?.features.some((feature) => feature.includes("Toit ouvrant")), false);
});

test("les horaires sont de 09:00 à 18:30", () => {
  strictEqual(company.hours[0]?.value, "09:00 – 18:30");
});

test("les adresses sont Renens et Vuarrens", () => {
  strictEqual(company.address, "Renens - Vuarrens");
});

test("la localisation affiche Renens puis Vuarrens", () => {
  deepStrictEqual(company.locations, ["Renens", "Vuarrens"]);
});

test("l'icône Instagram pointe vers la page Instagram de LocaFlash", () => {
  strictEqual(company.instagramUrl, "https://www.instagram.com/locaflash.ch/");
  strictEqual(company.instagramUrl.startsWith("https://www.instagram.com/"), true);
});

test("la Twingo a une boîte 5 vitesses", () => {
  const twingo = vehicles.find((v) => v.id === "citadine-twingo");
  strictEqual(twingo?.gears, "5 vitesses");
});

// Options réellement présentes sur le véhicule, telles que données par le client.
test("la Twingo affiche exactement les sept options du client", () => {
  const twingo = vehicles.find((v) => v.id === "citadine-twingo");
  strictEqual(twingo?.brand, "Renault");
  strictEqual(twingo?.model, "Twingo");
  deepStrictEqual(twingo?.features, [
    "❄️ Climatisation",
    "📻 Radio / câble USB",
    "🛣️ Tempomat (régulateur de vitesse)",
    "🌤️ Toit ouvrant panoramique électrique",
    "🔒 Verrouillage centralisé",
    "🎫 Vignettes autoroutières",
    "🪟 Vitres électriques",
  ]);
});

test("les options de Coquette et Silver sont classées par ordre alphabétique", () => {
  for (const id of ["citadine-twingo", "audi-silver"]) {
    const names = vehicles.find((v) => v.id === id)?.features.map((f) => f.slice(f.indexOf(" ") + 1)) ?? [];
    deepStrictEqual(names, [...names].sort((a, b) => a.localeCompare(b, "fr")));
  }
});

// La carte véhicule affiche les vitesses à la place du carburant.
test("les véhicules proposés affichent 5 et 6 vitesses sur leur carte", () => {
  deepStrictEqual(vehicles.filter((v) => !v.comingSoon).map((v) => v.gears), ["5 vitesses", "6 vitesses"]);
});
