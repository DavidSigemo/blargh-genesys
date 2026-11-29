<template>
  <div class="skills-table">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
      <h3>{{ title }}</h3>
      <div v-if="isCustom || isCustomKnowledge" style="display: flex; gap: 5px;">
        <button type="button" class="skill-btn-add" @click.prevent="addSkill" title="Add skill">+</button>
        <button type="button" class="skill-btn-remove" @click.prevent="removeSkill" title="Remove last skill" :disabled="(isCustom || isCustomKnowledge) ? Object.keys(customSkills).length === 0 : Object.keys(skills).length === 0">−</button>
      </div>
    </div>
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
              class="skill-name-clickable"
              @click="openDiceRoller(skill, skillKey)"
            >
              {{ skill.name }}
            </span>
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
            <span
              class="skill-name-clickable"
              @click="openDiceRollerCustom(skill, skillKey)"
            >
              {{ skill.name }}
            </span>
          </td>
          <td class="skill-char">
            <span :title="skill.characteristic">{{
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
  mounted() {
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
    openDiceRollerCustom(skill, skillKey) {
      this.$emit("open-roller", {
        skillName: skill.name,
        skillPath: `${this.customCategory}.${skillKey}`,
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
    addSkill() {
      const targetCategory = this.customCategory || this.category;
      const newSkillKey = `custom_${Date.now()}`;
      this.$emit("add-skill", {
        category: targetCategory,
        skillKey: newSkillKey,
        skillData: {
          name: "New Skill",
          characteristic: this.characteristics[0],
          rank: 0,
          career: false,
        },
      });
    },
    removeSkill() {
      // Only allow removal of custom skills
      if (!this.isCustom && !this.isCustomKnowledge) {
        return;
      }

      const targetCategory = this.customCategory || this.category;
      const skillsToUse = this.isCustomKnowledge ? this.customSkills : this.skills;
      const skillEntries = Object.entries(skillsToUse).filter(([_, skill]) => skill);

      if (skillEntries.length === 0) {
        return;
      }

      if (skillEntries.length === 1) {
        // Only one skill, ask for confirmation
        const [skillKey, skill] = skillEntries[0];
        if (confirm(`Remove skill "${skill.name || "Unnamed"}"?`)) {
          this.$emit("remove-skill", { category: targetCategory, skillKey });
        }
        return;
      }

      // Multiple skills, show selection dialog
      const skillOptions = skillEntries.map(([key, skill]) =>
        `<option value="${key}">${skill.name || "Unnamed"}</option>`
      ).join("");

      const dialog = new Dialog(
        {
          title: "Remove Skill",
          content: `
            <div>
              <label style="font-weight: bold;">Select skill to remove:</label>
              <select id="skill-to-remove" style="width: 100%; padding: 5px; margin-top: 5px;">
                ${skillOptions}
              </select>
            </div>
          `,
          buttons: {
            remove: {
              icon: '<i class="fas fa-trash"></i>',
              label: "Remove",
              callback: (html) => {
                const form = html instanceof jQuery ? html[0] : html;
                const skillKey = form.querySelector("#skill-to-remove")?.value;
                if (skillKey) {
                  this.$emit("remove-skill", { category: targetCategory, skillKey });
                }
              },
            },
            cancel: {
              icon: '<i class="fas fa-times"></i>',
              label: "Cancel",
            },
          },
          default: "remove",
        },
        { width: 400 }
      );

      dialog.render(true);
    },
  },
};
</script>

<style scoped>
.skill-btn-add,
.skill-btn-remove {
  padding: 4px 8px;
  background: #d4af37;
  color: #1a1a1a;
  border: 1px solid #8b7a3e;
  border-radius: 3px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.skill-btn-add:hover {
  background: #e6c547;
  border-color: #a0963c;
}

.skill-btn-remove:hover:not(:disabled) {
  background: #e6c547;
  border-color: #a0963c;
}

.skill-btn-remove:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
