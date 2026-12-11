import { createRoot, Root } from "react-dom/client";
import { flushSync } from "react-dom";
import React from "react";
import { DiceRoller, DiceRollerResult } from "../utils/dice-roller";
import { DiceRollerDialog as DiceRollerDialogComponent } from "../../components/dice/DiceRollerDialog";

/** A window for adding dice to a skill check and rolling it to chat. */
export class DiceRollerDialog extends foundry.applications.api.ApplicationV2 {
  static DEFAULT_OPTIONS: foundry.applications.api.ApplicationV2.DefaultOptions = {
    classes: ["genesys", "dice-roller-dialog"],
    position: { width: 500, height: "auto" },
  };

  diceRoller: DiceRoller;
  private reactRoot: Root | null = null;
  private isCustom: boolean = false;

  constructor(skillName: string, abilityDice: number, proficiencyDice: number, isCustom?: boolean) {
    super({ window: { title: isCustom ? `Custom Roll` : `Roll ${skillName}` } });
    this.diceRoller = new DiceRoller(skillName, abilityDice, proficiencyDice, isCustom);
    this.isCustom = !!isCustom;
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
        React.createElement(DiceRollerDialogComponent, {
          skillName: diceRoller.skillName,
          proficiencyDice: diceRoller.baseDice.proficiency,
          abilityDice: diceRoller.baseDice.ability,
          isCustom: this.isCustom,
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

  private _onRollDice(payload: {  proficiencyDice: number; abilityDice: number; additionalDice: any }): void {
    const { proficiencyDice, abilityDice, additionalDice } = payload;

    // Update additional dice
    this.diceRoller.baseDice.proficiency = proficiencyDice;
    this.diceRoller.baseDice.ability = abilityDice;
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

    // Build the chat message content
    let content = `<div class="genesys-roll-result">
      <h3>${this.diceRoller.skillName} Roll</h3>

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

    <div class="roll-summary" style="margin-top: 12px; padding: 12px; background: #3a3a3a; border-radius: 3px; border: 1px solid #505050; display: grid; grid-template-columns: 1fr auto; gap: 12px;">`;

    // Row 1: Success/Failure
    // Text (left)
    if (summary.success > 0) {
      content += `<div style="font-size: 14px;"><strong style="color: #41ad48;">(${summary.success}) Success${
        summary.success !== 1 ? "es" : ""
      }!</strong></div>`;
    } else if (summary.failure > 0) {
      content += `<div style="font-size: 14px;"><strong style="color: #ef4444;">(${summary.failure}) Failure${
        summary.failure !== 1 ? "s" : ""
      }!</strong></div>`;
    } else {
      content += `<div style="font-size: 14px;"><strong style="color: #ef4444;">(0) Failure!</strong></div>`;
    }

    // Icons (right)
    content += `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;">`;

    // Show success count if it's the result
    if (summary.success > 0) {
      content += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
        <div style="font-family: Genesys; font-size: 16px; color: #41ad48;">s</div>
        <div style="color: #41ad48; font-weight: bold; font-size: 11px;">${summary.success}</div>
      </div>`;
    } else if (summary.failure > 0) {
      content += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
        <div style="font-family: Genesys; font-size: 16px; color: #ef4444;">f</div>
        <div style="color: #ef4444; font-weight: bold; font-size: 11px;">${summary.failure}</div>
      </div>`;
    }

    content += `</div>`;

    // Row 2: Advantage/Threat (only if present)
    if (summary.advantage > 0 || summary.threat > 0) {
      // Text (left)
      if (summary.advantage > 0) {
        content += `<div style="font-size: 14px;"><strong style="color: #3b82f6;">(${summary.advantage}) Advantage${
          summary.advantage !== 1 ? "s" : ""
        }!</strong></div>`;
      } else if (summary.threat > 0) {
        content += `<div style="font-size: 14px;"><strong style="color: #f97316;">(${summary.threat}) Threat${
          summary.threat !== 1 ? "s" : ""
        }!</strong></div>`;
      }

      // Icons (right)
      content += `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;">`;

      // Show advantage if present
      if (summary.advantage > 0) {
        content += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #3b82f6;">a</div>
          <div style="color: #3b82f6; font-weight: bold; font-size: 11px;">${summary.advantage}</div>
        </div>`;
      }

      // Show threat if present (only if no advantage)
      if (summary.threat > 0 && summary.advantage === 0) {
        content += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #f97316;">h</div>
          <div style="color: #f97316; font-weight: bold; font-size: 11px;">${summary.threat}</div>
        </div>`;
      }

      content += `</div>`;
    }

    // Row 3: Triumph (only if present)
    if (summary.triumph > 0) {
      // Text (left)
      content += `<div style="font-size: 14px;"><strong style="color: #d4af37;">▲ (${summary.triumph}) Triumph${
        summary.triumph !== 1 ? "s" : ""
      }!</strong></div>`;

      // Icons (right)
      content += `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;">
        <div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #d4af37;">t</div>
          <div style="color: #d4af37; font-weight: bold; font-size: 11px;">${summary.triumph}</div>
        </div>
      </div>`;
    }

    // Row 4: Despair (only if present)
    if (summary.despair > 0) {
      // Text (left)
      content += `<div style="font-size: 14px;"><strong style="color: #991b1b;">▼ (${summary.despair}) Despair!</strong></div>`;

      // Icons (right)
      content += `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;">
        <div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
          <div style="font-family: Genesys; font-size: 16px; color: #991b1b;">d</div>
          <div style="color: #991b1b; font-weight: bold; font-size: 11px;">${summary.despair}</div>
        </div>
      </div>`;
    }

    content += `</div></div>`;

    // Create chat message
    ChatMessage.create({
      content: content,
      speaker: ChatMessage.getSpeaker({ actor: game.user?.character ?? null }),
    });
  }
}
