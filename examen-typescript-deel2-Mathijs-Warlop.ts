// Examen TypeScript, deel 2: praktijk
// Naam: Mathijs Warlop
// Datum: 17/12/2026
//
// Hernoem dit bestand naar examen-typescript-deel2-voornaam-familienaam.ts
//
// Uitvoeren:        npx tsx examen-typescript-deel2-Mathijs-Warlop.ts
// Types nakijken:   npx tsc --strict --noEmit --target es2022 examen-typescript-deel2-Mathijs-Warlop.ts
//
// Wijzig de gegevens en de testblokken niet.

// ---------- Deel A: Types en data verwerken ----------

// A1: schrijf hier de types Categorie en Bestelling.
// Zolang die types ontbreken, geeft de lijst hieronder een typefout. Dat is normaal.

// Een categorie is altijd een van deze drie waarden, geen willekeurige tekst.
type Categorie = "friet" | "snack" | "drank";

type Bestelling = {
  id: number;
  klant: string;
  gerecht: string;
  categorie: Categorie;
  prijs: number;
  aantal: number;
  betaald: boolean;
  opmerking?: string; // niet elke bestelling heeft een opmerking
};

// Gegevens (niet wijzigen)
const bestellingen: Bestelling[] = [
  {
    id: 1,
    klant: "Noor",
    gerecht: "Friet groot",
    categorie: "friet",
    prijs: 4.5,
    aantal: 2,
    betaald: true,
  },
  {
    id: 2,
    klant: "Sam",
    gerecht: "Bicky burger",
    categorie: "snack",
    prijs: 5,
    aantal: 1,
    betaald: false,
    opmerking: "zonder ui",
  },
  {
    id: 3,
    klant: "Noor",
    gerecht: "Cola",
    categorie: "drank",
    prijs: 2.5,
    aantal: 2,
    betaald: true,
  },
  {
    id: 4,
    klant: "Lotte",
    gerecht: "Friet klein",
    categorie: "friet",
    prijs: 3,
    aantal: 4,
    betaald: false,
  },
  {
    id: 5,
    klant: "Emir",
    gerecht: "Frikandel",
    categorie: "snack",
    prijs: 2.5,
    aantal: 3,
    betaald: true,
    opmerking: "extra mayo",
  },
  {
    id: 6,
    klant: "Sam",
    gerecht: "Water",
    categorie: "drank",
    prijs: 2,
    aantal: 1,
    betaald: true,
  },
  {
    id: 7,
    klant: "Lotte",
    gerecht: "Kaaskroket",
    categorie: "snack",
    prijs: 3,
    aantal: 2,
    betaald: true,
  },
  {
    id: 8,
    klant: "Jef",
    gerecht: "Friet groot",
    categorie: "friet",
    prijs: 4.5,
    aantal: 1,
    betaald: false,
  },
];

// A2: bedrag
// Het bedrag van een bestelling: de prijs maal het aantal.
function bedrag(bestelling: Bestelling): number {
  return bestelling.prijs * bestelling.aantal;
}

// A3: openstaand
// De id's van de onbetaalde bestellingen, van hoogste naar laagste bedrag.
// filter maakt een nieuwe array, dus sort wijzigt de originele lijst niet.
function openstaand(lijst: Bestelling[]): number[] {
  return lijst
    .filter((b) => !b.betaald)
    .sort((a, b) => bedrag(b) - bedrag(a))
    .map((b) => b.id);
}

// A4: omzet
// De som van de bedragen van alle betaalde bestellingen, met reduce.
function omzet(lijst: Bestelling[]): number {
  return lijst.reduce((som, b) => (b.betaald ? som + bedrag(b) : som), 0);
}

// A5: label
// Een regel tekst per bestelling. De opmerking komt er alleen bij als ze bestaat.
function label(bestelling: Bestelling): string {
  const tekst = `#${bestelling.id} ${bestelling.klant}: ${bestelling.aantal}x ${bestelling.gerecht} (€${bedrag(bestelling).toFixed(2)})`;
  if (bestelling.opmerking === undefined) {
    return tekst;
  }
  return `${tekst} [${bestelling.opmerking}]`;
}

// ---------- Deel B: Unions, Record, Set en Map ----------

// B1: type Betaling en functie beschrijf
// Een union van drie objecttypes. Aan de eigenschap soort herken je welk type het is.
type Betaling =
  | { soort: "cash"; ontvangen: number }
  | { soort: "kaart"; laatste4: string }
  | { soort: "bon"; code: string; waarde: number };

function beschrijf(betaling: Betaling, teBetalen: number): string {
  switch (betaling.soort) {
    case "cash": {
      const wisselgeld = betaling.ontvangen - teBetalen;
      return `Cash: €${wisselgeld.toFixed(2)} terug`;
    }
    case "kaart":
      return `Kaart eindigend op ${betaling.laatste4}: €${teBetalen.toFixed(2)}`;
    case "bon": {
      const rest = Math.max(teBetalen - betaling.waarde, 0);
      return `Bon ${betaling.code}: nog €${rest.toFixed(2)} te betalen`;
    }
    default: {
      // Komt er ooit een soort bij die hierboven ontbreekt, dan geeft deze regel een typefout.
      const nietBehandeld: never = betaling;
      return nietBehandeld;
    }
  }
}

// B2: omzetPerCategorie
// Elke categorie start op 0, zodat ze altijd in het resultaat staat.
function omzetPerCategorie(lijst: Bestelling[]): Record<Categorie, number> {
  const resultaat: Record<Categorie, number> = { friet: 0, snack: 0, drank: 0 };
  for (const b of lijst) {
    if (b.betaald) {
      resultaat[b.categorie] += bedrag(b);
    }
  }
  return resultaat;
}

// B3: aantalKlanten en stuksPerKlant
// Een Set bewaart elke naam maar een keer, dus size is het aantal verschillende klanten.
function aantalKlanten(lijst: Bestelling[]): number {
  const klanten = new Set<string>();
  for (const b of lijst) {
    klanten.add(b.klant);
  }
  return klanten.size;
}

// Een Map met per klant het totale aantal stuks.
// get geeft undefined voor een klant die er nog niet in zit; ?? 0 maakt daar 0 van.
function stuksPerKlant(lijst: Bestelling[]): Map<string, number> {
  const perKlant = new Map<string, number>();
  for (const b of lijst) {
    perKlant.set(b.klant, (perKlant.get(b.klant) ?? 0) + b.aantal);
  }
  return perKlant;
}

// ---------- Deel C: Klassen ----------

// C1: MenuItem en Gerecht
// abstract: je kan geen object van MenuItem zelf maken, alleen van subklassen.
abstract class MenuItem {
  readonly naam: string;
  // protected: niet bereikbaar van buiten de klasse, wel in subklassen.
  protected readonly basisprijs: number;

  constructor(naam: string, basisprijs: number) {
    this.naam = naam;
    this.basisprijs = basisprijs;
  }

  // Elke subklasse moet zelf zeggen hoe ze haar prijs berekent.
  abstract prijs(): number;

  toString(): string {
    return `${this.naam}: €${this.prijs().toFixed(2)}`;
  }
}

class Gerecht extends MenuItem {
  static readonly prijsPerSaus = 0.8;
  readonly sauzen: string[];

  constructor(naam: string, basisprijs: number, sauzen: string[]) {
    super(naam, basisprijs);
    this.sauzen = sauzen;
  }

  override prijs(): number {
    return this.basisprijs + this.sauzen.length * Gerecht.prijsPerSaus;
  }
}

// C2: Drank
class Drank extends MenuItem {
  static readonly statiegeldBedrag = 0.25;
  readonly statiegeld: boolean;

  constructor(naam: string, basisprijs: number, statiegeld: boolean) {
    super(naam, basisprijs);
    this.statiegeld = statiegeld;
  }

  override prijs(): number {
    return this.statiegeld
      ? this.basisprijs + Drank.statiegeldBedrag
      : this.basisprijs;
  }

  // Gebruikt toString van MenuItem en voegt er bij statiegeld tekst aan toe.
  override toString(): string {
    const tekst = super.toString();
    return this.statiegeld ? `${tekst} (incl. statiegeld)` : tekst;
  }
}

// C3: Menukaart
class Menukaart {
  // #: de lijst is van buiten de klasse niet bereikbaar.
  #items: MenuItem[] = [];

  voegToe(item: MenuItem): void {
    this.#items.push(item);
  }

  aantal(): number {
    return this.#items.length;
  }

  totaal(): number {
    return this.#items.reduce((som, item) => som + item.prijs(), 0);
  }

  // undefined bij een lege kaart.
  duurste(): MenuItem | undefined {
    let duurste: MenuItem | undefined = undefined;
    for (const item of this.#items) {
      if (duurste === undefined || item.prijs() > duurste.prijs()) {
        duurste = item;
      }
    }
    return duurste;
  }

  // map maakt een nieuwe array, dus sort wijzigt de volgorde van #items niet.
  namen(): string[] {
    return this.#items
      .map((item) => item.naam)
      .sort((a, b) => a.localeCompare(b));
  }
}

// ---------- Deel D: Toelichting (schrijf je antwoorden als commentaar) ----------

// D1: AI-logboek
// Prompt 1:

//examen typescript met ai
//hier is het gegeven document
//C:\FullStack\ExamensDecember\Typescript\Examen
//afspraken:
//je bestand moet zonder typefouten compileren in strict mode. gebruik nergens any en geen as om een fout te verbergen
//gebruik exact de namen van types functies, klassen en methides uit de oogave. de testblokken rekenen erop, alles staat op een vestand, geen import try catch, geen generics of async odig,zijzig dde gegevens en de testblokken in het startbestandniet

// Wat ik met het antwoord deed:
// Verworpen: de AI had de opgave nog niet en gokte de formaten en prijzen.
// Toen ik de uitvoer vergeleek, klopte die niet met de opgave, dus gaf ik de opgave mee in prompt
//
// Prompt 2:
// heel het examen staan in de examen folder, lees alles, en doe deel A
// Wat ik met het antwoord deed:
// overgenomen en herlezen, ik snap alles wat hij heeft gegenereerd, en ik vergeleek de tekstblok en verwachte uitvoer tot de uitvoer de console.
// zelfde wat ik heb gedaan met de andere delen

// D2a:
// Omat je in beschrijf() een switch doet op betaling.soort en dus weet het dat betaling.laatste4 bestaat als betaling.soort = "kaart" ->  { soort: "kaart"; laatste4: string }
//
// D2b:
// TypeScript geeft de fout "Cannot create an instance of an abstract class" (TS2511).
// MenuItem is abstract dus je kan der geen objecten mee maken, tzou ook nie logisch zijn want het is niet compleet, prijs() heeft geen inhoud bv

// ---------- Testblokken ----------
// Haal de commentaartekens /* en */ rond een testblok weg zodra je dat deel af hebt.

console.log("--- Deel A ---");
console.log("A2:", bedrag(bestellingen[0]), bedrag(bestellingen[4]));
console.log("A3:", openstaand(bestellingen));
console.log("A4:", omzet(bestellingen));
console.log("A5a:", label(bestellingen[0]));
console.log("A5b:", label(bestellingen[1]));

console.log("--- Deel B ---");
console.log("B1a:", beschrijf({ soort: "cash", ontvangen: 20 }, 12.5));
console.log("B1b:", beschrijf({ soort: "kaart", laatste4: "4417" }, 9));
console.log("B1c:", beschrijf({ soort: "bon", code: "KERMIS", waarde: 5 }, 12));
console.log("B2:", omzetPerCategorie(bestellingen));
console.log("B3a:", aantalKlanten(bestellingen));
const perKlant = stuksPerKlant(bestellingen);
console.log(
  "B3b:",
  perKlant.get("Lotte"),
  perKlant.get("Sam"),
  perKlant.has("Mila"),
);

console.log("--- Deel C ---");
const friet = new Gerecht("Friet groot", 4.5, ["mayo", "stoofvleessaus"]);
const cola = new Drank("Cola", 2.5, true);
const water = new Drank("Water", 2, false);
console.log("C1a:", friet.prijs(), friet.toString());
console.log("C2a:", cola.prijs(), water.prijs());
console.log("C2b:", cola.toString());
const kaart = new Menukaart();
console.log("C3a:", kaart.duurste());
kaart.voegToe(cola);
kaart.voegToe(friet);
kaart.voegToe(water);
console.log("C3b:", kaart.aantal(), kaart.totaal());
const top = kaart.duurste();
console.log("C3c:", top === undefined ? "leeg" : top.toString());
console.log("C3d:", kaart.namen());

export {};
