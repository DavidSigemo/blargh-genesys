import { GenesysCharacterData } from "./js/data/character";
import { GenesysCharacterSheet } from "./js/sheets/character-sheet";
import "./styles/index.css";

console.log("Genesys | Loading system");

Hooks.once("init", () => {
  console.log("Genesys | Initializing");

  // Register data models
  CONFIG.Actor.dataModels.player = GenesysCharacterData;

  CONFIG.Actor.typeLabels = {
    player: "Character",
    vehicle: "Vehicle",
  };

  // Register character sheet
  Actors.unregisterSheet("core", ActorSheet);
  Actors.registerSheet("blargh-genesys", GenesysCharacterSheet, {
    types: ["player"],
    makeDefault: true,
  });

  // Register Handlebars helpers
  Handlebars.registerHelper("substring", function (str: string, start: number, end: number) {
    return str.substring(start, end);
  });

  Handlebars.registerHelper("times", function (n: number, options: any) {
    let result = "";
    for (let i = 0; i < n; i++) {
      result += options.fn(i);
    }
    return result;
  });

  Handlebars.registerHelper("range", function (n: number) {
    return Array.from({ length: n }, (_, i) => i);
  });

  Handlebars.registerHelper("add", function (a: number, b: number) {
    return a + b;
  });

  Handlebars.registerHelper("lte", function (a: number, b: number) {
    return a <= b;
  });
});

Hooks.once("ready", () => {
  console.log("Genesys | System Ready");
});
