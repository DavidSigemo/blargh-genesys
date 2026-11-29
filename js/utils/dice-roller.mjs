export const DICE_TYPES = {
  BOOST: "boost",
  SETBACK: "setback",
  ABILITY: "ability",
  DIFFICULTY: "difficulty",
  PROFICIENCY: "proficiency",
  CHALLENGE: "challenge"
};

const DICE_FACES = {
  boost: [
    { blank: true },
    { blank: true },
    { success: 1 },
    { success: 1, advantage: 1 },
    { advantage: 2 },
    { advantage: 1 }
  ],
  setback: [
    { blank: true },
    { blank: true },
    { failure: 1 },
    { failure: 1 },
    { threat: 1 },
    { threat: 1 }
  ],
  ability: [
    { blank: true },
    { success: 1 },
    { success: 1 },
    { success: 2 },
    { advantage: 1 },
    { advantage: 1 },
    { success: 1, advantage: 1 },
    { advantage: 2 }
  ],
  difficulty: [
    { blank: true },
    { failure: 1 },
    { failure: 2 },
    { threat: 1 },
    { threat: 1 },
    { threat: 1 },
    { threat: 2 },
    { failure: 1, threat: 1 }
  ],
  proficiency: [
    { blank: true },
    { success: 1 },
    { success: 1 },
    { success: 2 },
    { success: 2 },
    { advantage: 1 },
    { success: 1, advantage: 1 },
    { success: 1, advantage: 1 },
    { success: 1, advantage: 1 },
    { advantage: 2 },
    { advantage: 2 },
    { triumph: 1 }
  ],
  challenge: [
    { blank: true },
    { failure: 1 },
    { failure: 1 },
    { failure: 2 },
    { failure: 2 },
    { threat: 1 },
    { threat: 1 },
    { failure: 1, threat: 1 },
    { failure: 1, threat: 1 },
    { threat: 2 },
    { threat: 2 },
    { despair: 1 }
  ]
};

export class DiceRoller {
  constructor(skillName, abilityDice, proficiencyDice) {
    this.skillName = skillName;
    this.baseDice = {
      ability: abilityDice,
      proficiency: proficiencyDice
    };
    this.additionalDice = {
      boost: 0,
      setback: 0,
      difficulty: 0,
      challenge: 0
    };
  }

  rollDice() {
    const rolls = {
      boost: this._rollDiceType(DICE_TYPES.BOOST, this.additionalDice.boost),
      setback: this._rollDiceType(DICE_TYPES.SETBACK, this.additionalDice.setback),
      ability: this._rollDiceType(DICE_TYPES.ABILITY, this.baseDice.ability),
      difficulty: this._rollDiceType(DICE_TYPES.DIFFICULTY, this.additionalDice.difficulty),
      proficiency: this._rollDiceType(DICE_TYPES.PROFICIENCY, this.baseDice.proficiency),
      challenge: this._rollDiceType(DICE_TYPES.CHALLENGE, this.additionalDice.challenge)
    };

    return this._processResults(rolls);
  }

  _rollDiceType(type, count) {
    const results = [];
    const faces = DICE_FACES[type];

    for (let i = 0; i < count; i++) {
      const faceIndex = Math.floor(Math.random() * faces.length);
      results.push({ ...faces[faceIndex], faceIndex: faceIndex + 1 });
    }

    return results;
  }

  _processResults(rolls) {
    let success = 0,
      failure = 0,
      advantage = 0,
      threat = 0,
      triumph = 0,
      despair = 0;

    // Count positive dice
    for (const die of rolls.boost) {
      success += die.success || 0;
      advantage += die.advantage || 0;
      triumph += die.triumph || 0;
    }

    for (const die of rolls.ability) {
      success += die.success || 0;
      advantage += die.advantage || 0;
    }

    for (const die of rolls.proficiency) {
      success += die.success || 0;
      advantage += die.advantage || 0;
      triumph += die.triumph || 0;
    }

    // Count negative dice
    for (const die of rolls.setback) {
      failure += die.failure || 0;
      threat += die.threat || 0;
    }

    for (const die of rolls.difficulty) {
      failure += die.failure || 0;
      threat += die.threat || 0;
    }

    for (const die of rolls.challenge) {
      failure += die.failure || 0;
      threat += die.threat || 0;
      despair += die.despair || 0;
    }

    // Cancel out success/failure and advantage/threat
    const netSuccess = Math.max(0, success - failure);
    const netAdvantage = Math.max(0, advantage - threat);
    const netThreat = Math.max(0, threat - advantage);
    const netFailure = Math.max(0, failure - success);

    return {
      rolls,
      summary: {
        success: netSuccess,
        failure: netFailure,
        advantage: netAdvantage,
        threat: netThreat,
        triumph,
        despair
      }
    };
  }

  static getDiceVisuals() {
    return {
      boost: { symbol: "j", color: "#2563eb", label: "Boost" },
      setback: { symbol: "j", color: "#000000", label: "Setback" },
      ability: { symbol: "k", color: "#22c55e", label: "Ability" },
      difficulty: { symbol: "k", color: "#a855f7", label: "Difficulty" },
      proficiency: { symbol: "l", color: "#fbbf24", label: "Proficiency" },
      challenge: { symbol: "l", color: "#991b1b", label: "Challenge" }
    };
  }

  static getSymbolMap() {
    return {
      success: "s",
      failure: "f",
      advantage: "a",
      threat: "h",
      triumph: "t",
      despair: "d"
    };
  }
}
