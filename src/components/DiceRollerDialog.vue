<template>
  <div class="dice-roller-dialog">
    <h2>{{ skillName }}</h2>

    <div class="dice-configuration">
      <div class="base-dice">
        <h3>Base Dice Pool</h3>
        <div class="dice-row">
          <div class="dice-group">
            <label>Proficiency Dice</label>
            <div class="dice-display proficiency-display">
              <div
                v-for="i in proficiencyDice"
                :key="`prof-${i}`"
                class="die-icon"
                style="color: #ffff00"
              >
                l
              </div>
            </div>
            <span class="dice-count">{{ proficiencyDice }}d12</span>
          </div>
          <div class="dice-group">
            <label>Ability Dice</label>
            <div class="dice-display ability-display">
              <div
                v-for="i in abilityDice"
                :key="`abil-${i}`"
                class="die-icon"
                style="color: #41ad48"
              >
                k
              </div>
            </div>
            <span class="dice-count">{{ abilityDice }}d8</span>
          </div>
        </div>
      </div>

      <div class="additional-dice">
        <h3>Additional Dice</h3>
        <div class="dice-row">
          <div class="dice-modifier">
            <label>Boost Dice</label>
            <div class="dice-input-group">
              <button class="dice-btn minus" @click.prevent="decrementDice('boost')">−</button>
              <input
                v-model.number="additionalDice.boost"
                type="number"
                class="dice-input"
                min="0"
              />
              <button class="dice-btn plus" @click.prevent="incrementDice('boost')">+</button>
            </div>
            <span class="dice-info">d6 (Blue)</span>
          </div>
          <div class="dice-modifier">
            <label>Setback Dice</label>
            <div class="dice-input-group">
              <button class="dice-btn minus" @click.prevent="decrementDice('setback')">−</button>
              <input
                v-model.number="additionalDice.setback"
                type="number"
                class="dice-input"
                min="0"
              />
              <button class="dice-btn plus" @click.prevent="incrementDice('setback')">+</button>
            </div>
            <span class="dice-info">d6 (Black)</span>
          </div>
        </div>

        <div class="dice-row">
          <div class="dice-modifier">
            <label>Difficulty Dice</label>
            <div class="dice-input-group">
              <button class="dice-btn minus" @click.prevent="decrementDice('difficulty')">−</button>
              <input
                v-model.number="additionalDice.difficulty"
                type="number"
                class="dice-input"
                min="0"
              />
              <button class="dice-btn plus" @click.prevent="incrementDice('difficulty')">+</button>
            </div>
            <span class="dice-info">d8 (Purple)</span>
          </div>
          <div class="dice-modifier">
            <label>Challenge Dice</label>
            <div class="dice-input-group">
              <button class="dice-btn minus" @click.prevent="decrementDice('challenge')">−</button>
              <input
                v-model.number="additionalDice.challenge"
                type="number"
                class="dice-input"
                min="0"
              />
              <button class="dice-btn plus" @click.prevent="incrementDice('challenge')">+</button>
            </div>
            <span class="dice-info">d12 (Dark Red)</span>
          </div>
        </div>
      </div>
    </div>

    <div class="dice-actions">
      <button class="btn btn-primary" @click="rollDice">Roll Dice</button>
    </div>
  </div>
</template>

<script>
export default {
  name: "DiceRollerDialog",
  props: {
    skillName: {
      type: String,
      required: true,
    },
    proficiencyDice: {
      type: Number,
      required: true,
    },
    abilityDice: {
      type: Number,
      required: true,
    },
  },
  data() {
    return {
      additionalDice: {
        boost: 0,
        setback: 0,
        difficulty: 0,
        challenge: 0,
      },
    };
  },
  methods: {
    incrementDice(type) {
      this.additionalDice[type] += 1;
    },
    decrementDice(type) {
      if (this.additionalDice[type] > 0) {
        this.additionalDice[type] -= 1;
      }
    },
    rollDice() {
      this.$emit("roll", {
        additionalDice: this.additionalDice,
      });
    },
  },
};
</script>

<style scoped>
/* Component-specific styles here */
</style>
