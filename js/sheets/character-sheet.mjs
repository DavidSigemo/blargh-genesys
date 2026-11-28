export class GenesysCharacterSheet extends ActorSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["genesys", "sheet", "actor", "player"],
      template: "systems/blargh-genesys/templates/sheets/character-sheet.html",
      width: 700,
      height: 900,
      tabs: [{ navSelector: ".sheet-tabs", contentSelector: ".sheet-body", initial: "stats" }]
    });
  }

  get title() {
    return `${this.actor.name} - Character`;
  }

  async getData(options) {
    const context = await super.getData(options);
    context.system = this.actor.system;
    return context;
  }

  activateListeners(html) {
    super.activateListeners(html);

    // Handle numeric input changes
    html.find("input[type='number']").on("change", this._onNumberChange.bind(this));
  }

  async _onNumberChange(event) {
    const field = event.target.name;
    const value = parseInt(event.target.value, 10) || 0;

    await this.actor.update({ [field]: value });
  }
}
