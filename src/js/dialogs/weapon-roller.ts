import { createRoot, Root } from "react-dom/client";
import { flushSync } from "react-dom";
import React from "react";
import { DiceRoller, DiceRollerResult } from "../utils/dice-roller";
import { WeaponRollerDialog as WeaponRollerDialogComponent } from "../../components/dice/WeaponRollerDialog";

/** A window for adding dice to a weapon attack and rolling it to chat. */
export class WeaponRollerDialog extends foundry.applications.api.ApplicationV2 {
  static DEFAULT_OPTIONS: foundry.applications.api.ApplicationV2.DefaultOptions = {
    classes: ["genesys", "weapon-roller-dialog"],
    position: { width: 500, height: "auto" },
  };

  diceRoller: DiceRoller;
  weaponName: string;
  skillName: string;
  damageFormula: string;
  brawn: number;
  critThreshold: number;
  private reactRoot: Root | null = null;

  constructor(
    weaponName: string,
    skillName: string,
    proficiencyDice: number,
    abilityDice: number,
    damageFormula: string,
    brawn: number,
    critThreshold: number
  ) {
    super({ window: { title: `Roll ${weaponName}` } });

    this.diceRoller = new DiceRoller(skillName, abilityDice, proficiencyDice);
    this.weaponName = weaponName;
    this.skillName = skillName;
    this.damageFormula = damageFormula;
    this.brawn = brawn;
    this.critThreshold = critThreshold;
  }

  private calculateBaseDamage(): number {
    const formula = this.damageFormula.trim();

    // Handle empty or invalid formula
    if (!formula || formula === '+') {
      return 0;
    }

    // Handle brawn-based damage (+X)
    if (formula.startsWith('+')) {
      const modifier = parseInt(formula.substring(1));
      return !isNaN(modifier) ? this.brawn + modifier : 0;
    }

    // Handle fixed damage
    const damage = parseInt(formula);
    return !isNaN(damage) ? damage : 0;
  }

  // React renders the content, so there is no HTML to produce.
  protected async _renderHTML(): Promise<null> {
    return null;
  }

  protected _replaceHTML(_result: unknown, content: HTMLElement): void {
    this.reactRoot ??= createRoot(content);
    const diceRoller = this.diceRoller;

    // Render synchronously so Foundry measures the full content for height: "auto".
    flushSync(() => {
      this.reactRoot!.render(
        React.createElement(WeaponRollerDialogComponent, {
          weaponName: this.weaponName,
          skillName: this.skillName,
          proficiencyDice: diceRoller.baseDice.proficiency,
          abilityDice: diceRoller.baseDice.ability,
          damageFormula: this.damageFormula,
          brawn: this.brawn,
          critThreshold: this.critThreshold,
          onRoll: this._onRollDice.bind(this),
        })
      );
    });
  }

  protected _onClose(options: foundry.applications.api.ApplicationV2.CloseOptions): void {
    this.reactRoot?.unmount();
    this.reactRoot = null;
    super._onClose(options);
  }

  private _onRollDice(payload: { additionalDice: any }): void {
    const { additionalDice } = payload;

    // Update additional dice
    this.diceRoller.additionalDice = additionalDice;

    // Roll the dice
    const result = this.diceRoller.rollDice();

    // Post to chat
    this._postResultsToChat(result);

    // Close the dialog
    void this.close();
  }

  private _postResultsToChat(result: DiceRollerResult): void {
    const summary = result.summary;
    const rolls = result.rolls;
    const baseDamage = this.calculateBaseDamage();

    // Build the chat message content
    let content = `<div class="genesys-roll-result">
      <h3>${this.weaponName} - ${this.skillName} Attack</h3>

      <div class="dice-rolls-summary">`;

    // Show individual dice rolls
    const diceOrder = ["proficiency", "ability", "boost", "challenge", "difficulty", "setback"];
    for (const diceType of diceOrder) {
      const diceRolls = rolls[diceType as keyof typeof rolls];
      if (diceRolls.length === 0) continue;

      const diceVisuals = DiceRoller.getDiceVisuals();
      const visual = diceVisuals[diceType];

      // Build dice display
      let diceDisplay = "";
      for (let i = 0; i < diceRolls.length; i++) {
        diceDisplay += `<span style="font-family: Genesys; font-size: 16px; color: ${visual.color}; margin-right: 4px;">${visual.symbol}</span>`;
      }

      content += `<div class="dice-type-group" style="margin: 8px 0;">
        <div style="color: #000000; margin-bottom: 4px;">
          <strong>${visual.label}:</strong> ${diceDisplay}
        </div>
        <div style="font-family: Genesys; font-size: 16px; color: #000000; letter-spacing: 2px;">`;

      for (const roll of diceRolls) {
        if (roll.blank) {
          content += `−`;
        } else {
          if (roll.success) {
            for (let i = 0; i < roll.success; i++) {
              content += `<span style="color: #41ad48;">s</span>`;
            }
          }
          if (roll.failure) {
            for (let i = 0; i < roll.failure; i++) {
              content += `<span style="color: #ef4444;">f</span>`;
            }
          }
          if (roll.advantage) {
            for (let i = 0; i < roll.advantage; i++) {
              content += `<span style="color: #3b82f6;">a</span>`;
            }
          }
          if (roll.threat) {
            for (let i = 0; i < roll.threat; i++) {
              content += `<span style="color: #f97316;">h</span>`;
            }
          }
          if (roll.triumph) {
            content += `<span style="color: #d4af37;">t</span>`;
          }
          if (roll.despair) {
            content += `<span style="color: #991b1b;">d</span>`;
          }
        }
        content += ` `;
      }

      content += `</div></div>`;
    }

    content += `</div>

    <div class="roll-summary" style="margin-top: 12px; padding: 12px; background: #3a3a3a; border-radius: 3px; border: 1px solid #505050;">`;

    // Attack Success/Failure
    if (summary.success > 0) {
      content += `<div style="font-size: 14px; margin-bottom: 8px;"><strong style="color: #41ad48;">✓ Attack Hits!</strong> (${summary.success} ${summary.success === 1 ? 'Success' : 'Successes'})</div>`;

      // Calculate damage
      const totalDamage = baseDamage + (summary.success > 1 ? summary.success - 1 : 0);
      content += `<div style="font-size: 14px; margin-bottom: 8px;"><strong style="color: #d4af37;">Damage:</strong> ${totalDamage}</div>`;

      // Check for critical
      if (summary.advantage >= this.critThreshold) {
        content += `<div style="font-size: 14px; color: #991b1b;"><strong>⚠ CRITICAL HIT!</strong> (${summary.advantage} Advantages ≥ ${this.critThreshold} Threshold)</div>`;
        content += `<button class="d100-crit-roll" data-action="roll-d100" style="margin-top: 8px; padding: 6px 12px; background: #991b1b; color: white; border: none; border-radius: 3px; cursor: pointer; font-weight: bold;">Roll d100</button>`;
      }
    } else if (summary.failure > 0) {
      content += `<div style="font-size: 14px; margin-bottom: 8px;"><strong style="color: #ef4444;">✗ Attack Misses!</strong> (${summary.failure} ${summary.failure === 1 ? 'Failure' : 'Failures'})</div>`;
    } else {
      content += `<div style="font-size: 14px; margin-bottom: 8px;"><strong style="color: #ef4444;">✗ Attack Misses!</strong></div>`;
    }

    // Show advantage/threat if present
    if (summary.advantage > 0 || summary.threat > 0) {
      content += `<div style="font-size: 12px; margin-top: 8px;">`;
      if (summary.advantage > 0) {
        content += `<strong style="color: #3b82f6;">${summary.advantage} Advantage${summary.advantage !== 1 ? 's' : ''}</strong>`;
      }
      if (summary.threat > 0 && summary.advantage === 0) {
        content += `<strong style="color: #f97316;">${summary.threat} Threat${summary.threat !== 1 ? 's' : ''}</strong>`;
      }
      content += `</div>`;
    }

    // Show triumph/despair if present
    if (summary.triumph > 0 || summary.despair > 0) {
      content += `<div style="font-size: 12px; margin-top: 4px;">`;
      if (summary.triumph > 0) {
        content += `<strong style="color: #d4af37;">▲ Triumph</strong>`;
      }
      if (summary.despair > 0) {
        content += `<strong style="color: #991b1b;">▼ Despair</strong>`;
      }
      content += `</div>`;
    }

    content += `</div></div>`;

    // Create chat message
    ChatMessage.create({
      content: content,
      speaker: ChatMessage.getSpeaker({ actor: game.user?.character ?? null }),
    });
  }
}
