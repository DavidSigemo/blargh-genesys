import { DiceRollerDialog } from "../dialogs/dice-roller.mjs";

export class GenesysCharacterSheet extends ActorSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["genesys", "sheet", "actor", "player"],
      template: "systems/blargh-genesys/templates/sheets/character-sheet.html",
      width: 1200,
      height: 1200,
      scrollY: [".sheet-body"]
    });
  }

  get title() {
    return `${this.actor.name} - Character`;
  }

  async getData(options) {
    const context = await super.getData(options);
    context.system = this.actor.system;

    // Calculate dice pools for all skills
    context.skillsWithDice = this._calculateAllDicePools();

    // Add characteristics list for dropdowns
    context.characteristics = ["brawn", "agility", "intellect", "cunning", "willpower", "presence"];

    return context;
  }

  _calculateAllDicePools() {
    const system = this.actor.system;
    const result = {};

    Object.entries(system.skills).forEach(([category, skills]) => {
      result[category] = {};
      Object.entries(skills).forEach(([skillKey, skill]) => {
        const charValue = system.characteristics[skill.characteristic] || 0;
        const skillRank = skill.rank || 0;

        const totalDice = Math.max(charValue, skillRank);
        const proficiencyDice = Math.min(charValue, skillRank);
        const abilityDice = totalDice - proficiencyDice;

        result[category][skillKey] = {
          ...skill,
          charValue,
          totalDice,
          proficiencyDice,
          abilityDice
        };
      });
    });

    return result;
  }

  activateListeners(html) {
    super.activateListeners(html);

    // Handle numeric input changes
    html.find("input[type='number']").on("change", this._onNumberChange.bind(this));

    // Handle skill rank box clicks
    html.find(".skill-rank-box").on("click", this._onRankBoxClick.bind(this));

    // Handle career checkbox changes
    html.find(".skill-career-checkbox").on("change", this._onCareerChange.bind(this));

    // Handle custom skill name and characteristic changes
    html.find(".skill-name-input").on("change", this._onSkillNameChange.bind(this));
    html.find(".skill-characteristic-select").on("change", this._onCharacteristicChange.bind(this));

    // Handle skill name clicks to open dice roller
    html.find(".skill-name-clickable").on("click", this._onSkillNameClick.bind(this));
  }

  async _onNumberChange(event) {
    const field = event.target.name;
    const value = parseInt(event.target.value, 10) || 0;

    await this.actor.update({ [field]: value });
  }

  async _onRankBoxClick(event) {
    const box = event.currentTarget;
    const skillPath = box.dataset.skillPath;
    const boxIndex = parseInt(box.dataset.boxIndex, 10);
    const newRank = boxIndex + 1;

    // Get current rank to check if we're decreasing it
    const pathParts = skillPath.split(".");
    let currentRank = 0;
    if (pathParts.length === 4) {
      // Format: system.skills.category.skillKey.rank
      const [, , category, skillKey] = pathParts;
      currentRank = this.actor.system.skills[category][skillKey].rank || 0;
    }

    // If clicking the same rank, decrease by 1; otherwise set to new rank
    const finalRank = currentRank === newRank ? Math.max(0, newRank - 1) : newRank;

    await this.actor.update({ [skillPath]: finalRank });
  }

  async _onCareerChange(event) {
    const checkbox = event.currentTarget;
    const skillPath = checkbox.dataset.skillPath;

    await this.actor.update({ [skillPath]: checkbox.checked });
  }

  async _onSkillNameChange(event) {
    const input = event.currentTarget;
    const skillPath = input.dataset.skillPath;
    const value = input.value;

    await this.actor.update({ [skillPath]: value });
  }

  async _onCharacteristicChange(event) {
    const select = event.currentTarget;
    const skillPath = select.dataset.skillPath;
    const value = select.value;

    await this.actor.update({ [skillPath]: value });
  }

  _onSkillNameClick(event) {
    const skillName = $(event.currentTarget).text();
    const skillPath = $(event.currentTarget).data("skillPath");
    const skillData = this._getSkillDataByPath(skillPath);

    if (skillData) {
      new DiceRollerDialog(skillName, skillData.abilityDice, skillData.proficiencyDice).render(true);
    }
  }

  _getSkillDataByPath(skillPath) {
    const system = this.actor.system;
    const context = this._calculateAllDicePools();

    // Parse skillPath like "general.athletics" or "customKnowledge.custom-knowledge-1"
    const pathParts = skillPath.split(".");
    if (pathParts.length !== 2) return null;

    const [category, skillKey] = pathParts;
    const diceInfo = context[category] && context[category][skillKey];

    if (diceInfo) {
      return {
        abilityDice: diceInfo.abilityDice,
        proficiencyDice: diceInfo.proficiencyDice
      };
    }

    return null;
  }
}
