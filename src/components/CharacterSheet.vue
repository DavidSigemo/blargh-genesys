<template>
  <form class="genesys-character-sheet" autocomplete="off">
    <!-- Sheet Header -->
    <div class="sheet-header">
      <div class="header-row">
        <div class="form-group">
          <label for="name">Character Name</label>
          <input
            type="text"
            id="name"
            name="name"
            :value="actor.name"
            @change="updateField('name', $event)"
          />
        </div>
        <div class="form-group">
          <label for="species">Species/Archetype</label>
          <input
            type="text"
            id="species"
            name="system.species"
            :value="system.species"
            @change="updateField('system.species', $event)"
          />
        </div>
        <div class="form-group">
          <label for="career">Career</label>
          <input
            type="text"
            id="career"
            name="system.career"
            :value="system.career"
            @change="updateField('system.career', $event)"
          />
        </div>
        <div class="form-group">
          <label for="player">Player</label>
          <input
            type="text"
            id="player"
            name="system.player"
            :value="system.player"
            @change="updateField('system.player', $event)"
          />
        </div>
      </div>
    </div>

    <!-- Sheet Body -->
    <div class="sheet-body">
      <!-- Defense & Health Stats -->
      <div class="stats-row">
        <div class="stat-box">
          <h3>Soak Value</h3>
          <input
            type="number"
            name="system.soakValue"
            :value="system.soakValue"
            @change="updateField('system.soakValue', $event)"
            min="0"
          />
        </div>

        <div class="stat-box">
          <h3>Wounds</h3>
          <div class="stat-pair">
            <div class="stat-input">
              <label for="wounds-threshold">Threshold</label>
              <input
                type="number"
                id="wounds-threshold"
                name="system.wounds.threshold"
                :value="system.wounds.threshold"
                @change="updateField('system.wounds.threshold', $event)"
                min="0"
              />
            </div>
            <div class="stat-input">
              <label for="wounds-current">Current</label>
              <input
                type="number"
                id="wounds-current"
                name="system.wounds.current"
                :value="system.wounds.current"
                @change="updateField('system.wounds.current', $event)"
                min="0"
              />
            </div>
          </div>
        </div>

        <div class="stat-box">
          <h3>Strain</h3>
          <div class="stat-pair">
            <div class="stat-input">
              <label for="strain-threshold">Threshold</label>
              <input
                type="number"
                id="strain-threshold"
                name="system.strain.threshold"
                :value="system.strain.threshold"
                @change="updateField('system.strain.threshold', $event)"
                min="0"
              />
            </div>
            <div class="stat-input">
              <label for="strain-current">Current</label>
              <input
                type="number"
                id="strain-current"
                name="system.strain.current"
                :value="system.strain.current"
                @change="updateField('system.strain.current', $event)"
                min="0"
              />
            </div>
          </div>
        </div>

        <div class="stat-box">
          <h3>Defense</h3>
          <div class="stat-pair">
            <div class="stat-input">
              <label for="defense-ranged">Ranged</label>
              <input
                type="number"
                id="defense-ranged"
                name="system.defense.ranged"
                :value="system.defense.ranged"
                @change="updateField('system.defense.ranged', $event)"
                min="0"
              />
            </div>
            <div class="stat-input">
              <label for="defense-melee">Melee</label>
              <input
                type="number"
                id="defense-melee"
                name="system.defense.melee"
                :value="system.defense.melee"
                @change="updateField('system.defense.melee', $event)"
                min="0"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Characteristics -->
      <div class="characteristics-section">
        <h2>Characteristics</h2>
        <div class="characteristics-grid">
          <div v-for="char in characteristics" :key="char" class="characteristic">
            <label :for="char">{{ capitalizeFirst(char) }}</label>
            <input
              type="number"
              :id="char"
              :name="`system.characteristics.${char}`"
              :value="system.characteristics[char]"
              @change="updateField(`system.characteristics.${char}`, $event)"
              min="1"
              max="5"
            />
          </div>
        </div>
      </div>

      <!-- Skills Section -->
      <div class="skills-section">
        <h2>Skills</h2>
        <div class="skills-columns">
          <!-- Left Column -->
          <div class="skills-column">
            <SkillTable
              title="General Skills"
              :skills="skillsWithDice.general"
              category="general"
              :characteristics="characteristics"
              @open-roller="openDiceRoller"
              @update-field="updateField"
            />

            <SkillTable
              title="Magic Skills"
              :skills="skillsWithDice.magic"
              category="magic"
              :characteristics="characteristics"
              @open-roller="openDiceRoller"
              @update-field="updateField"
            />
          </div>

          <!-- Right Column -->
          <div class="skills-column">
            <SkillTable
              title="Combat Skills"
              :skills="skillsWithDice.combat"
              category="combat"
              :characteristics="characteristics"
              @open-roller="openDiceRoller"
              @update-field="updateField"
            />

            <SkillTable
              title="Social Skills"
              :skills="skillsWithDice.social"
              category="social"
              :characteristics="characteristics"
              @open-roller="openDiceRoller"
              @update-field="updateField"
            />

            <SkillTable
              title="Knowledge Skills"
              :skills="{}"
              :custom-skills="skillsWithDice.customKnowledge"
              category="knowledge"
              custom-category="customKnowledge"
              is-custom-knowledge
              :characteristics="characteristics"
              @open-roller="openDiceRoller"
              @update-field="updateField"
              @add-skill="addSkill"
              @remove-skill="removeSkill"
            />

            <SkillTable
              title="Custom Skills"
              :skills="skillsWithDice.custom"
              category="custom"
              is-custom
              :characteristics="characteristics"
              @open-roller="openDiceRoller"
              @update-field="updateField"
              @add-skill="addSkill"
              @remove-skill="removeSkill"
            />
          </div>
        </div>
      </div>
    </div>
  </form>
</template>

<script>
import SkillTable from "./SkillTable.vue";

export default {
  name: "CharacterSheet",
  components: {
    SkillTable,
  },
  props: {
    actor: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      characteristics: ["brawn", "agility", "intellect", "cunning", "willpower", "presence"],
    };
  },
  mounted() {
  },
  watch: {
    "actor.system.skills": {
      handler() {
        this.$forceUpdate();
      },
      deep: true,
    },
  },
  computed: {
    system() {
      return this.actor.system || {};
    },
    skillsWithDice() {
      return this.calculateAllDicePools();
    },
  },
  methods: {
    updateField(fieldPathOrPayload, event) {
      let fieldPath, value, isRankToggle;

      // Handle both direct event and payload object
      if (event) {
        // Called from form input with event
        fieldPath = fieldPathOrPayload;
        value = event.target.type === "number" ? parseInt(event.target.value, 10) || 0 : event.target.value;
      } else {
        // Called from SkillTable with payload object
        fieldPath = fieldPathOrPayload.fieldPath;
        value = fieldPathOrPayload.value;
        isRankToggle = fieldPathOrPayload.isRankToggle;
      }

      this.$emit("update-field", { fieldPath, value, isRankToggle });
    },
    capitalizeFirst(str) {
      return str.charAt(0).toUpperCase() + str.slice(1);
    },
    calculateAllDicePools() {
      const result = {};
      const system = this.system;

      Object.entries(system.skills || {}).forEach(([category, skills]) => {
        result[category] = {};
        Object.entries(skills).forEach(([skillKey, skill]) => {
          // Skip null/deleted skills
          if (!skill) return;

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
            abilityDice,
          };
        });
      });

      return result;
    },
    openDiceRoller(skillData) {
      this.$emit("open-roller", skillData);
    },
    addSkill(payload) {
      const { category, skillKey, skillData } = payload;
      const characteristics = ["brawn", "agility", "intellect", "cunning", "willpower", "presence"];

      const content = `
        <div style="display: flex; flex-direction: column; gap: 15px;">
          <div>
            <label style="font-weight: bold;">Skill Name:</label>
            <input type="text" id="skill-name" placeholder="Enter skill name" style="width: 100%; padding: 5px; margin-top: 5px; box-sizing: border-box;" />
          </div>
          <div>
            <label style="font-weight: bold;">Characteristic:</label>
            <select id="skill-char" style="width: 100%; padding: 5px; margin-top: 5px; box-sizing: border-box;">
              ${characteristics.map(c => `<option value="${c}">${c}</option>`).join("")}
            </select>
          </div>
        </div>
      `;

      const dialog = new Dialog(
        {
          title: "Add Custom Skill",
          content,
          buttons: {
            add: {
              icon: '<i class="fas fa-check"></i>',
              label: "Add",
              callback: (html) => {
                const form = html instanceof jQuery ? html[0] : html;
                const skillName = form.querySelector("#skill-name")?.value || "";
                const skillChar = form.querySelector("#skill-char")?.value || "intellect";

                if (skillName.trim()) {
                  this.$emit("add-skill", {
                    category,
                    skillKey,
                    skillData: {
                      name: skillName,
                      characteristic: skillChar,
                      rank: 0,
                      career: false,
                    }
                  });
                }
              },
            },
            cancel: {
              icon: '<i class="fas fa-times"></i>',
              label: "Cancel",
            },
          },
          default: "add",
        },
        { width: 400 }
      );

      dialog.render(true);
    },
    removeSkill(payload) {
      const { category, skillKey } = payload;
      const fieldPath = `system.skills.${category}.${skillKey}`;
      this.$emit("remove-skill", { fieldPath });
    },
  },
};
</script>

<style scoped>
/* Component-specific styles here */
</style>
