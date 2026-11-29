<template>
  <div class="skills-table">
    <h3>{{ title }}</h3>
    <table class="skill-table">
      <thead>
        <tr>
          <th class="skill-name">{{ isCustomKnowledge ? "Skill Name" : "Skill" }}</th>
          <th class="skill-char">Char</th>
          <th class="skill-dice">Dice Pool</th>
          <th class="skill-career">Career?</th>
          <th class="skill-rank">Rank</th>
        </tr>
      </thead>
      <tbody>
        <!-- Regular Skills -->
        <tr v-for="(skill, skillKey) in skills" :key="skillKey" class="skill-row">
          <td class="skill-name">
            <span
              v-if="!isCustom && !isCustomKnowledge"
              class="skill-name-clickable"
              @click="openDiceRoller(skill, skillKey)"
            >
              {{ skill.name }}
            </span>
            <input
              v-else
              type="text"
              class="skill-name-input"
              :value="skill.name"
              :data-skill-path="`system.skills.${category}.${skillKey}.name`"
              @change="emitUpdateField(`system.skills.${category}.${skillKey}.name`, $event)"
              placeholder="Enter skill name..."
            />
          </td>
          <td class="skill-char">
            <select
              v-if="isCustom || isCustomKnowledge"
              class="skill-characteristic-select"
              @change="
                emitUpdateField(`system.skills.${category}.${skillKey}.characteristic`, $event)
              "
            >
              <option
                v-for="char in characteristics"
                :key="char"
                :value="char"
                :selected="skill.characteristic === char"
              >
                {{ substring(char, 0, 3) }}
              </option>
            </select>
            <span v-else :title="skill.characteristic">{{
              substring(skill.characteristic, 0, 3)
            }}</span>
          </td>
          <td class="skill-dice">
            <div class="dice-pool">
              <div
                v-for="i in skill.proficiencyDice"
                :key="`prof-${i}`"
                class="die proficiency-die"
                title="Proficiency"
              >
                ⬢
              </div>
              <div
                v-for="i in skill.abilityDice"
                :key="`abil-${i}`"
                class="die ability-die"
                title="Ability"
              >
                ◆
              </div>
            </div>
          </td>
          <td class="skill-career">
            <input
              type="checkbox"
              class="skill-career-checkbox"
              :checked="skill.career"
              @change="emitUpdateField(`system.skills.${category}.${skillKey}.career`, $event)"
            />
          </td>
          <td class="skill-rank">
            <div
              v-for="i in 5"
              :key="i"
              class="skill-rank-box"
              :class="{ marked: i <= skill.rank }"
              @click="toggleRank(skillKey, i - 1)"
            />
          </td>
        </tr>

        <!-- Custom Skills (for Knowledge section) -->
        <tr v-for="(skill, skillKey) in customSkills" :key="`custom-${skillKey}`" class="skill-row">
          <td class="skill-name">
            <input
              type="text"
              class="skill-name-input"
              :value="skill.name"
              @change="emitUpdateField(`system.skills.${customCategory}.${skillKey}.name`, $event)"
              placeholder="Enter skill name..."
            />
          </td>
          <td class="skill-char">
            <select
              class="skill-characteristic-select"
              @change="
                emitUpdateField(
                  `system.skills.${customCategory}.${skillKey}.characteristic`,
                  $event
                )
              "
            >
              <option
                v-for="char in characteristics"
                :key="char"
                :value="char"
                :selected="skill.characteristic === char"
              >
                {{ substring(char, 0, 3) }}
              </option>
            </select>
          </td>
          <td class="skill-dice">
            <div class="dice-pool">
              <div
                v-for="i in skill.proficiencyDice"
                :key="`prof-${i}`"
                class="die proficiency-die"
                title="Proficiency"
              >
                ⬢
              </div>
              <div
                v-for="i in skill.abilityDice"
                :key="`abil-${i}`"
                class="die ability-die"
                title="Ability"
              >
                ◆
              </div>
            </div>
          </td>
          <td class="skill-career">
            <input
              type="checkbox"
              class="skill-career-checkbox"
              :checked="skill.career"
              @change="
                emitUpdateField(`system.skills.${customCategory}.${skillKey}.career`, $event)
              "
            />
          </td>
          <td class="skill-rank">
            <div
              v-for="i in 5"
              :key="i"
              class="skill-rank-box"
              :class="{ marked: i <= skill.rank }"
              @click="toggleRank(skillKey, i - 1, customCategory)"
            />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: "SkillTable",
  props: {
    title: {
      type: String,
      required: true,
    },
    skills: {
      type: Object,
      required: true,
    },
    customSkills: {
      type: Object,
      default: () => ({}),
    },
    category: {
      type: String,
      required: true,
    },
    customCategory: {
      type: String,
      default: null,
    },
    isCustom: {
      type: Boolean,
      default: false,
    },
    isCustomKnowledge: {
      type: Boolean,
      default: false,
    },
    characteristics: {
      type: Array,
      required: true,
    },
  },
  methods: {
    openDiceRoller(skill, skillKey) {
      this.$emit("open-roller", {
        skillName: skill.name,
        skillPath: `${this.category}.${skillKey}`,
        proficiencyDice: skill.proficiencyDice,
        abilityDice: skill.abilityDice,
      });
    },
    emitUpdateField(fieldPath, event) {
      const value =
        event.target.type === "checkbox"
          ? event.target.checked
          : event.target.type === "number"
            ? parseInt(event.target.value, 10) || 0
            : event.target.value;
      this.$emit("update-field", { fieldPath, value });
    },
    toggleRank(skillKey, boxIndex, categoryOverride = null) {
      const targetCategory = categoryOverride || this.category;
      const fieldPath = `system.skills.${targetCategory}.${skillKey}.rank`;
      this.$emit("update-field", { fieldPath, value: boxIndex + 1, isRankToggle: true });
    },
    substring(str, start, end) {
      return str.substring(start, end);
    },
  },
};
</script>

<style scoped>
/* Component-specific styles here */
</style>
