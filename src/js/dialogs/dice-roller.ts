import { createRoot, Root } from "react-dom/client";
import { flushSync } from "react-dom";
import React from "react";
import { DiceRoller, DiceRollerResult } from "../utils/dice-roller";
import { DiceRollerDialog as DiceRollerDialogComponent } from "../../components/dice/DiceRollerDialog";
import { postResultsToChat } from "../utils/chat-helpers";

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

  private async _onRollDice(payload: {
    proficiencyDice: number;
    abilityDice: number;
    additionalDice: any;
  }): Promise<void> {
    const { proficiencyDice, abilityDice, additionalDice } = payload;

    // Update additional dice
    this.diceRoller.baseDice.proficiency = proficiencyDice;
    this.diceRoller.baseDice.ability = abilityDice;
    this.diceRoller.additionalDice = additionalDice;

    // Roll the dice
    const result = this.diceRoller.rollDice();

    // Post to chat
    await postResultsToChat(this.diceRoller, result);

    // Close the dialog
    void this.close();
  }
}

export interface DicePool {
  boost: number;
  setback: number;
  ability: number;
  difficulty: number;
  proficiency: number;
  challenge: number;
}

export const genesysAPI = {
  rollDice(pool: DicePool): DiceRollerResult {
    const roller = new DiceRoller("Custom Roll", pool.ability, pool.proficiency, true);

    roller.additionalDice = {
      boost: pool.boost,
      setback: pool.setback,
      difficulty: pool.difficulty,
      challenge: pool.challenge,
    };

    return roller.rollDice();
  },

  async rollDiceToChat(pool: DicePool): Promise<void> {
    const roller = new DiceRoller("Custom Roll", pool.ability, pool.proficiency, true);

    roller.additionalDice = {
      boost: pool.boost,
      setback: pool.setback,
      difficulty: pool.difficulty,
      challenge: pool.challenge,
    };

    const result = roller.rollDice();
    await postResultsToChat(roller, result);

    window.dispatchEvent(new Event("genesysDiceRolled"));
  },

  getDiceVisuals: DiceRoller.getDiceVisuals,
  getSymbolMap: DiceRoller.getSymbolMap,
};

export type GenesysAPI = typeof genesysAPI;
