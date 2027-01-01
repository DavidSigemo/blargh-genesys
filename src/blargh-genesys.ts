import { GenesysCharacterData } from "./js/data/character";
import { GenesysVehicleData } from "./js/data/vehicle";
import { GenesysCareerData } from "./js/data/career";
import { GenesysArchetypeData } from "./js/data/archetype";
import { GenesysCharacterSheet } from "./js/sheets/character-sheet";
import { GenesysCareerSheet } from "./js/sheets/career-sheet";
import { GenesysArchetypeSheet } from "./js/sheets/archetype-sheet";
import "./styles/index.css";
import { GenesysVehicleSheet } from "./js/sheets/vehicle-sheet";
import { genesysAPI } from "./js/dialogs/dice-roller";

const CRITICAL_INJURIES = [
  { range: "01–05", severity: "Easy", name: "Minor Nick", description: "The target suffers 1 strain." },
  { range: "06–10", severity: "Easy", name: "Slowed Down", description: "The target can only act during the last allied Initiative slot on their next turn." },
  { range: "11–15", severity: "Easy", name: "Sudden Jolt", description: "The target drops whatever is in hand." },
  { range: "16–20", severity: "Easy", name: "Distracted", description: "The target cannot perform a free maneuver during their next turn." },
  { range: "21–25", severity: "Easy", name: "Off-Balance", description: "Add <span style=\"font-family: Genesys; color: #6c2a84;\">k</span> to the target's next skill check." },
  { range: "26–30", severity: "Easy", name: "Discouraging Wound", description: "Move one player pool Story Point to the Game Master pool (reverse if NPC)." },
  { range: "31–35", severity: "Easy", name: "Stunned", description: "The target is staggered until the end of their next turn." },
  { range: "36–40", severity: "Easy", name: "Stinger", description: "Increase the difficulty of the target's next check by one." },
  { range: "41–45", severity: "Average", name: "Bowled Over", description: "The target is knocked prone and suffers 1 strain." },
  { range: "46–50", severity: "Average", name: "Head Ringer", description: "The target increases the difficulty of all Intellect and Cunning checks by one until this Critical Injury is healed." },
  { range: "51–55", severity: "Average", name: "Fearsome Wound", description: "The target increases the difficulty of all Presence and Willpower checks by one until this Critical Injury is healed." },
  { range: "56–60", severity: "Average", name: "Agonizing Wound", description: "The target increases the difficulty of all Brawn and Agility checks by one until this Critical Injury is healed." },
  { range: "61–65", severity: "Average", name: "Slightly Dazed", description: "The target is disoriented until this Critical Injury is healed." },
  { range: "66–70", severity: "Average", name: "Scattered Senses", description: "The target removes all <span style=\"font-family: Genesys; color: #3b82f6;\">j</span> from skill checks until this Critical Injury is healed." },
  { range: "71–75", severity: "Average", name: "Hamstrung", description: "The target loses their free maneuver until this Critical Injury is healed." },
  { range: "76–80", severity: "Average", name: "Overpowered", description: "The target leaves themself open, and the attacker may immediately attempt another attack against them as an incidental, using the exact same pool as the original attack." },
  { range: "81–85", severity: "Average", name: "Winded", description: "The target cannot voluntarily suffer strain to activate any abilities or gain additional maneuvers until this Critical Injury is healed." },
  { range: "86–90", severity: "Average", name: "Compromised", description: "Increase difficulty of all skill checks by one until this Critical Injury is healed." },
  { range: "91–95", severity: "Hard", name: "At the Brink", description: "The target suffers 2 strain each time they perform an action until this Critical Injury is healed." },
  { range: "96–100", severity: "Hard", name: "Crippled", description: "One of the target's limbs (selected by the GM) is impaired until this Critical Injury is healed. Increase difficulty of all checks that require use of that limb by one." },
  { range: "101–105", severity: "Hard", name: "Maimed", description: "One of the target's limbs (selected by the GM) is permanently lost. Unless the target has a cybernetic or prosthetic replacement, the target cannot perform actions that would require the use of that limb. All other actions gain <span style=\"font-family: Genesys; color: #3b82f6;\">j</span> until this Critical Injury is healed." },
  { range: "106–110", severity: "Hard", name: "Horrific Injury", description: "Roll 1d10 to determine which of the target's characteristics is affected: 1–3 for Brawn, 4–6 for Agility, 7 for Intellect, 8 for Cunning, 9 for Presence, 10 for Willpower. Until this Critical Injury is healed, treat that characteristic as one point lower." },
  { range: "111–115", severity: "Hard", name: "Temporarily Disabled", description: "The target is immobilized until this Critical Injury is healed." },
  { range: "116–120", severity: "Hard", name: "Blinded", description: "The target can no longer see. Upgrade the difficulty of all checks twice, and upgrade the difficulty of Perception and Vigilance checks three times, until this Critical Injury is healed." },
  { range: "121–125", severity: "Hard", name: "Knocked Senseless", description: "The target is staggered until this Critical Injury is healed." },
  { range: "126–130", severity: "Daunting", name: "Gruesome Injury", description: "Roll 1d10 to determine which of the target's characteristics is affected: 1–3 for Brawn, 4–6 for Agility, 7 for Intellect, 8 for Cunning, 9 for Presence, 10 for Willpower. That characteristic is permanently reduced by one, to a minimum of 1." },
  { range: "131–140", severity: "Daunting", name: "Bleeding Out", description: "Until this Critical Injury is healed, every round, the target suffers 1 wound and 1 strain at the beginning of their turn. For every 5 wounds they suffer beyond their wound threshold, they suffer one additional Critical Injury. Roll on the chart, suffering the injury (if they suffer this result a second time due to this, roll again)." },
  { range: "141–150", severity: "Daunting", name: "The End Is Nigh", description: "The target dies after the last Initiative slot during the next round unless this Critical Injury is healed." },
  { range: "151+", severity: "—", name: "Dead", description: "Complete, obliterated death" },
];

function getDifficultyDice(severity: string): string {
  const diceCount: Record<string, number> = {
    Easy: 1,
    Average: 2,
    Hard: 3,
    Daunting: 4,
    "—": 0,
  };
  const count = diceCount[severity] || 0;
  let dice = "";
  for (let i = 0; i < count; i++) {
    dice += `<span style="font-family: Genesys; font-size: 16px; color: #522381; margin-right: 2px;">k</span>`;
  }
  return dice;
}

function getCriticalInjury(roll: number) {
  if (roll <= 5) return CRITICAL_INJURIES[0];
  if (roll <= 10) return CRITICAL_INJURIES[1];
  if (roll <= 15) return CRITICAL_INJURIES[2];
  if (roll <= 20) return CRITICAL_INJURIES[3];
  if (roll <= 25) return CRITICAL_INJURIES[4];
  if (roll <= 30) return CRITICAL_INJURIES[5];
  if (roll <= 35) return CRITICAL_INJURIES[6];
  if (roll <= 40) return CRITICAL_INJURIES[7];
  if (roll <= 45) return CRITICAL_INJURIES[8];
  if (roll <= 50) return CRITICAL_INJURIES[9];
  if (roll <= 55) return CRITICAL_INJURIES[10];
  if (roll <= 60) return CRITICAL_INJURIES[11];
  if (roll <= 65) return CRITICAL_INJURIES[12];
  if (roll <= 70) return CRITICAL_INJURIES[13];
  if (roll <= 75) return CRITICAL_INJURIES[14];
  if (roll <= 80) return CRITICAL_INJURIES[15];
  if (roll <= 85) return CRITICAL_INJURIES[16];
  if (roll <= 90) return CRITICAL_INJURIES[17];
  if (roll <= 95) return CRITICAL_INJURIES[18];
  if (roll <= 100) return CRITICAL_INJURIES[19];
  if (roll <= 105) return CRITICAL_INJURIES[20];
  if (roll <= 110) return CRITICAL_INJURIES[21];
  if (roll <= 115) return CRITICAL_INJURIES[22];
  if (roll <= 120) return CRITICAL_INJURIES[23];
  if (roll <= 125) return CRITICAL_INJURIES[24];
  if (roll <= 130) return CRITICAL_INJURIES[25];
  if (roll <= 140) return CRITICAL_INJURIES[26];
  if (roll <= 150) return CRITICAL_INJURIES[27];
  return CRITICAL_INJURIES[28];
}

console.log("Genesys | Loading system");

Hooks.once("init", () => {
  console.log("Genesys | Initializing");

  // Register data models
  CONFIG.Actor.dataModels.player = GenesysCharacterData;
  CONFIG.Actor.dataModels.vehicle = GenesysVehicleData;

  CONFIG.Actor.typeLabels = {
    player: "Character",
    vehicle: "Vehicle",
  };

  CONFIG.Item.dataModels.career = GenesysCareerData;
  CONFIG.Item.dataModels.archetype = GenesysArchetypeData;

  CONFIG.Item.typeLabels = {
    item: "Item",
    career: "Career",
    archetype: "Archetype",
  };

  // Register character sheet, replacing the core v1 sheet
  const { Actors } = foundry.documents.collections;
  Actors.unregisterSheet("core", foundry.appv1.sheets.ActorSheet);
  Actors.registerSheet("blargh-genesys", GenesysCharacterSheet, {
    types: ["player"],
    makeDefault: true,
  });

  // Register vehicle sheet
  Actors.registerSheet("blargh-genesys", GenesysVehicleSheet, {
    types: ["vehicle"],
    makeDefault: true,
  });

  // Register career item sheet
  const { Items } = foundry.documents.collections;
  Items.registerSheet("blargh-genesys", GenesysCareerSheet, {
    types: ["career"],
    makeDefault: true,
  });

  // Register archetype item sheet
  Items.registerSheet("blargh-genesys", GenesysArchetypeSheet, {
    types: ["archetype"],
    makeDefault: true,
  });

  Object.assign(game.system, {
    api: genesysAPI,
  });
});

const PRIOR_INJURY_OPTIONS = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

/**
 * Asks how many Critical Injuries the target already has. Resolves to the
 * bonus to add to the d100 roll, or null if the dialog was cancelled.
 */
async function promptPriorInjuries(): Promise<number | null> {
  const options = PRIOR_INJURY_OPTIONS.map(
    (value) => `<option value="${value}"${value === 0 ? " selected" : ""}>${value}</option>`
  ).join("");

  const result = await foundry.applications.api.DialogV2.wait({
    window: { title: "Critical Injury Roll" },
    content: `
      <div style="padding: 12px;">
        <label for="prior-injuries" style="display: block; margin-bottom: 8px;">
          <strong>Prior Critical Injuries on Target:</strong>
        </label>
        <select id="prior-injuries" name="priorInjuries" style="width: 100%; padding: 6px; border-radius: 3px; border: 1px solid #505050;">
          ${options}
        </select>
      </div>
    `,
    buttons: [
      {
        action: "roll",
        label: "Roll",
        icon: "fa-solid fa-dice-d20",
        default: true,
        callback: (_event, button) => {
          const select = button.form?.elements.namedItem("priorInjuries");
          return select instanceof HTMLSelectElement ? parseInt(select.value || "0", 10) : 0;
        },
      },
      { action: "cancel", label: "Cancel", icon: "fa-solid fa-times" },
    ],
    rejectClose: false,
  });

  // Cancel resolves to its action name and closing the window resolves to null.
  return typeof result === "number" ? result : null;
}

function renderCriticalInjuryResult(roll: number, priorInjuries: number): string {
  const finalRoll = roll + priorInjuries;
  const injury = getCriticalInjury(finalRoll);

  return `<div style="padding: 8px; background: #3a3a3a; border-radius: 3px; border: 1px solid #505050; margin-top: 8px;">
    <div style="font-size: 14px; margin-bottom: 8px;">
      <strong style="color: #d4af37;">d100 Roll:</strong> ${roll}${priorInjuries > 0 ? ` + ${priorInjuries} (prior injuries) = <strong style="color: #d4af37;">${finalRoll}</strong>` : ""}
    </div>
    <div style="border-top: 1px solid #505050; padding-top: 8px;">
      <div style="font-size: 13px; margin-bottom: 4px;">
        <strong style="color: #d4af37;">${injury.range}</strong> — <strong>${injury.severity}</strong> ${getDifficultyDice(injury.severity)}
      </div>
      <div style="font-size: 14px; font-weight: bold; color: #fff; margin-bottom: 4px;">
        ${injury.name}
      </div>
      <div style="font-size: 13px; color: #ccc; line-height: 1.4;">
        ${injury.description}
      </div>
    </div>
  </div>`;
}

Hooks.on("renderChatMessageHTML", (message, html) => {
  html.querySelectorAll<HTMLElement>(".d100-crit-roll").forEach((d100Button) => {
    d100Button.addEventListener("click", async () => {
      const priorInjuries = await promptPriorInjuries();
      if (priorInjuries === null) return;

      const roll = Math.floor(Math.random() * 100) + 1;
      const rollResult = renderCriticalInjuryResult(roll, priorInjuries);

      message.update({ content: message.content + rollResult });
      d100Button.remove();
    });
  });
});

Hooks.once("ready", () => {
  console.log("Genesys | System Ready");
});
