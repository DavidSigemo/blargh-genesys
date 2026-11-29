import { DiceRoller } from "../utils/dice-roller.mjs";

export class DiceRollerDialog extends Dialog {
  static generateDiceDisplay(type, count) {
    let symbol = "";
    let color = "";

    if (type === "proficiency") {
      symbol = "l";
      color = "#fbbf24";
    } else if (type === "ability") {
      symbol = "k";
      color = "#22c55e";
    }

    let html = "";
    for (let i = 0; i < count; i++) {
      html += `<div class="die-icon" style="color: ${color}; font-family: Genesys;">${symbol}</div>`;
    }
    return html;
  }

  static generateContent(skillName, proficiencyDice, abilityDice) {
    return `<div class="dice-roller-dialog">
      <h2>${skillName}</h2>
      <div class="dice-configuration">
        <div class="base-dice">
          <h3>Base Dice Pool</h3>
          <div class="dice-row">
            <div class="dice-group">
              <label>Proficiency Dice</label>
              <div class="dice-display proficiency-display">
                ${DiceRollerDialog.generateDiceDisplay("proficiency", proficiencyDice)}
              </div>
              <span class="dice-count">${proficiencyDice}d12</span>
            </div>
            <div class="dice-group">
              <label>Ability Dice</label>
              <div class="dice-display ability-display">
                ${DiceRollerDialog.generateDiceDisplay("ability", abilityDice)}
              </div>
              <span class="dice-count">${abilityDice}d8</span>
            </div>
          </div>
        </div>

        <div class="additional-dice">
          <h3>Additional Dice</h3>
          <div class="dice-row">
            <div class="dice-modifier">
              <label>Boost Dice</label>
              <div class="dice-input-group">
                <button class="dice-btn minus" data-dice-type="boost">−</button>
                <input type="number" class="dice-input" data-dice-type="boost" value="0" min="0" />
                <button class="dice-btn plus" data-dice-type="boost">+</button>
              </div>
              <span class="dice-info">d6 (Blue)</span>
            </div>
            <div class="dice-modifier">
              <label>Setback Dice</label>
              <div class="dice-input-group">
                <button class="dice-btn minus" data-dice-type="setback">−</button>
                <input type="number" class="dice-input" data-dice-type="setback" value="0" min="0" />
                <button class="dice-btn plus" data-dice-type="setback">+</button>
              </div>
              <span class="dice-info">d6 (Black)</span>
            </div>
          </div>

          <div class="dice-row">
            <div class="dice-modifier">
              <label>Difficulty Dice</label>
              <div class="dice-input-group">
                <button class="dice-btn minus" data-dice-type="difficulty">−</button>
                <input type="number" class="dice-input" data-dice-type="difficulty" value="0" min="0" />
                <button class="dice-btn plus" data-dice-type="difficulty">+</button>
              </div>
              <span class="dice-info">d8 (Purple)</span>
            </div>
            <div class="dice-modifier">
              <label>Challenge Dice</label>
              <div class="dice-input-group">
                <button class="dice-btn minus" data-dice-type="challenge">−</button>
                <input type="number" class="dice-input" data-dice-type="challenge" value="0" min="0" />
                <button class="dice-btn plus" data-dice-type="challenge">+</button>
              </div>
              <span class="dice-info">d12 (Dark Red)</span>
            </div>
          </div>
        </div>
      </div>

      <div class="dice-actions">
        <button class="btn btn-primary roll-dice">Roll Dice</button>
      </div>

      <div class="dice-results" style="display: none;">
        <h3>Results</h3>
        <div class="dice-rolls"></div>
        <div class="roll-summary">
          <div class="summary-item success">
            <span class="symbol">s</span>
            <span class="count">0</span>
          </div>
          <div class="summary-item failure">
            <span class="symbol">f</span>
            <span class="count">0</span>
          </div>
          <div class="summary-item advantage">
            <span class="symbol">a</span>
            <span class="count">0</span>
          </div>
          <div class="summary-item threat">
            <span class="symbol">h</span>
            <span class="count">0</span>
          </div>
          <div class="summary-item triumph">
            <span class="symbol">t</span>
            <span class="count">0</span>
          </div>
          <div class="summary-item despair">
            <span class="symbol">d</span>
            <span class="count">0</span>
          </div>
        </div>
      </div>
    </div>`;
  }

  constructor(skillName, abilityDice, proficiencyDice) {
    const diceRoller = new DiceRoller(skillName, abilityDice, proficiencyDice);

    const buttons = {
      close: {
        icon: '<i class="fas fa-times"></i>',
        label: "Close",
        callback: () => {}
      }
    };

    super(
      {
        title: `Roll ${skillName}`,
        content: DiceRollerDialog.generateContent(skillName, proficiencyDice, abilityDice),
        buttons: buttons,
        default: "close"
      },
      {
        width: 500,
        height: "auto",
        classes: ["genesys", "dice-roller-dialog"]
      }
    );

    this.diceRoller = diceRoller;
  }

  activateListeners(html) {
    super.activateListeners(html);

    html.find(".dice-btn").on("click", (e) => this._onDiceButtonClick(e));
    html.find(".dice-input").on("change", (e) => this._onDiceInputChange(e));
    html.find(".roll-dice").on("click", () => this._onRollDice(html));
  }

  _onDiceButtonClick(event) {
    const button = $(event.currentTarget);
    const diceType = button.data("dice-type");
    const input = button.closest(".dice-input-group").find(`.dice-input[data-dice-type="${diceType}"]`);
    let value = parseInt(input.val(), 10) || 0;

    if (button.hasClass("plus")) {
      value++;
    } else if (button.hasClass("minus")) {
      value = Math.max(0, value - 1);
    }

    input.val(value);
  }

  _onDiceInputChange(event) {
    const input = $(event.currentTarget);
    let value = parseInt(input.val(), 10) || 0;
    value = Math.max(0, value);
    input.val(value);
  }

  _onRollDice(html) {
    // Update additional dice from inputs
    this.diceRoller.additionalDice.boost = parseInt(html.find('.dice-input[data-dice-type="boost"]').val(), 10) || 0;
    this.diceRoller.additionalDice.setback = parseInt(html.find('.dice-input[data-dice-type="setback"]').val(), 10) || 0;
    this.diceRoller.additionalDice.difficulty = parseInt(html.find('.dice-input[data-dice-type="difficulty"]').val(), 10) || 0;
    this.diceRoller.additionalDice.challenge = parseInt(html.find('.dice-input[data-dice-type="challenge"]').val(), 10) || 0;

    // Roll the dice
    const result = this.diceRoller.rollDice();

    // Post to chat
    this._postResultsToChat(result);

    // Close the dialog
    this.close();
  }

  _postResultsToChat(result) {
    const summary = result.summary;
    const rolls = result.rolls;

    // Build the chat message content
    let content = `<div class="genesys-roll-result">
      <h3>${this.diceRoller.skillName} Roll</h3>

      <div class="dice-rolls-summary">`;

    // Show individual dice rolls
    const diceOrder = ["proficiency", "ability", "boost", "challenge", "difficulty", "setback"];
    for (const diceType of diceOrder) {
      const diceRolls = rolls[diceType];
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
              content += `<span style="color: #22c55e;">s</span>`;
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
      content += `<div style="font-size: 14px;"><strong style="color: #22c55e;">(${summary.success}) Success${summary.success !== 1 ? 'es' : ''}!</strong></div>`;
    } else if (summary.failure > 0) {
      content += `<div style="font-size: 14px;"><strong style="color: #ef4444;">(${summary.failure}) Failure${summary.failure !== 1 ? 's' : ''}!</strong></div>`;
    } else {
      content += `<div style="font-size: 14px;"><strong style="color: #ef4444;">(0) Failure!</strong></div>`;
    }

    // Icons (right)
    content += `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); gap: 6px;">`;

    // Show success count if it's the result
    if (summary.success > 0) {
      content += `<div style="text-align: center; padding: 4px; background: #2a2a2a; border-radius: 2px;">
        <div style="font-family: Genesys; font-size: 16px; color: #22c55e;">s</div>
        <div style="color: #22c55e; font-weight: bold; font-size: 11px;">${summary.success}</div>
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
        content += `<div style="font-size: 14px;"><strong style="color: #3b82f6;">(${summary.advantage}) Advantage${summary.advantage !== 1 ? 's' : ''}!</strong></div>`;
      } else if (summary.threat > 0) {
        content += `<div style="font-size: 14px;"><strong style="color: #f97316;">(${summary.threat}) Threat${summary.threat !== 1 ? 's' : ''}!</strong></div>`;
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
      content += `<div style="font-size: 14px;"><strong style="color: #d4af37;">▲ (${summary.triumph}) Triumph${summary.triumph !== 1 ? 's' : ''}!</strong></div>`;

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
      speaker: ChatMessage.getSpeaker({ actor: game.user.character })
    });
  }
}
