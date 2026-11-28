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
});

Hooks.once("ready", () => {
  console.log("Genesys | System Ready");
});
