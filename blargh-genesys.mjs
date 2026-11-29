import { GenesysCharacterData } from "./js/data/character.mjs";
import { GenesysCharacterSheet } from "./js/sheets/character-sheet.mjs";

console.log("Genesys | Loading system");

Hooks.once("init", () => {
  console.log("Genesys | Initializing");

  // Register data models
  CONFIG.Actor.dataModels.player = GenesysCharacterData;

  CONFIG.Actor.typeLabels = {
    player: "Character",
    vehicle: "Vehicle"
  };

  // Register character sheet
  Actors.unregisterSheet("core", ActorSheet);
  Actors.registerSheet("blargh-genesys", GenesysCharacterSheet, {
    types: ["player"],
    makeDefault: true
  });

  // Register Handlebars helpers
  Handlebars.registerHelper("substring", function(str, start, end) {
    return str.substring(start, end);
  });

  Handlebars.registerHelper("times", function(n, options) {
    let result = "";
    for (let i = 0; i < n; i++) {
      result += options.fn(i);
    }
    return result;
  });

  Handlebars.registerHelper("range", function(n) {
    return Array.from({ length: n }, (_, i) => i);
  });

  Handlebars.registerHelper("add", function(a, b) {
    return a + b;
  });

  Handlebars.registerHelper("lte", function(a, b) {
    return a <= b;
  });
});

Hooks.once("ready", () => {
  console.log("Genesys | System Ready");
});
