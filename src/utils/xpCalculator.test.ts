import { describe, it, expect } from "vitest";
import {
  calculateCharacteristicCost,
  calculateSkillRankCost,
  calculateSkillRankCostRange,
  calculateTalentCost,
  calculateSpentXp,
} from "./xpCalculator";
import { Archetype } from "@/types/archetype";
import { Talent } from "@/types/talent";

describe("xpCalculator", () => {
  describe("calculateCharacteristicCost", () => {
    it("should calculate cost as 10 * rating", () => {
      expect(calculateCharacteristicCost(1)).toBe(10);
      expect(calculateCharacteristicCost(2)).toBe(20);
      expect(calculateCharacteristicCost(3)).toBe(30);
      expect(calculateCharacteristicCost(4)).toBe(40);
      expect(calculateCharacteristicCost(5)).toBe(50);
    });
  });

  describe("calculateSkillRankCost", () => {
    describe("career skills", () => {
      it("should cost 5 * rank", () => {
        expect(calculateSkillRankCost(1, true)).toBe(5);
        expect(calculateSkillRankCost(2, true)).toBe(10);
        expect(calculateSkillRankCost(3, true)).toBe(15);
        expect(calculateSkillRankCost(4, true)).toBe(20);
        expect(calculateSkillRankCost(5, true)).toBe(25);
      });
    });

    describe("non-career skills", () => {
      it("should cost 5 * rank + 5", () => {
        expect(calculateSkillRankCost(1, false)).toBe(10);
        expect(calculateSkillRankCost(2, false)).toBe(15);
        expect(calculateSkillRankCost(3, false)).toBe(20);
        expect(calculateSkillRankCost(4, false)).toBe(25);
        expect(calculateSkillRankCost(5, false)).toBe(30);
      });
    });
  });

  describe("calculateSkillRankCostRange", () => {
    it("should sum costs for each rank in range (career)", () => {
      // Cost to go from 0 to 1: 5*1 = 5
      expect(calculateSkillRankCostRange(0, 1, true)).toBe(5);

      // Cost to go from 0 to 2: 5*1 + 5*2 = 15
      expect(calculateSkillRankCostRange(0, 2, true)).toBe(15);

      // Cost to go from 1 to 3: 5*2 + 5*3 = 25
      expect(calculateSkillRankCostRange(1, 3, true)).toBe(25);

      // Cost to go from 0 to 5: 5+10+15+20+25 = 75
      expect(calculateSkillRankCostRange(0, 5, true)).toBe(75);
    });

    it("should sum costs for each rank in range (non-career)", () => {
      // Cost to go from 0 to 1: 5*1+5 = 10
      expect(calculateSkillRankCostRange(0, 1, false)).toBe(10);

      // Cost to go from 0 to 2: (5*1+5) + (5*2+5) = 10 + 15 = 25
      expect(calculateSkillRankCostRange(0, 2, false)).toBe(25);

      // Cost to go from 2 to 4: (5*3+5) + (5*4+5) = 20 + 25 = 45
      expect(calculateSkillRankCostRange(2, 4, false)).toBe(45);
    });

    it("should return 0 when fromRank equals toRank", () => {
      expect(calculateSkillRankCostRange(2, 2, true)).toBe(0);
      expect(calculateSkillRankCostRange(2, 2, false)).toBe(0);
    });
  });

  describe("calculateTalentCost", () => {
    it("calculates cost for non-ranked talent", () => {
      const talent: Talent = {
        name: "Test Talent",
        tier: 2,
        ranked: false,
        ranks: 0,
        activation: false,
        rules: "Test",
      };

      expect(calculateTalentCost(talent)).toBe(10); // 5 * 2
    });

    it("calculates cost for ranked talent with multiple ranks", () => {
      const talent: Talent = {
        name: "Ranked Talent",
        tier: 2,
        ranked: true,
        ranks: 3,
        activation: false,
        rules: "Test",
      };

      expect(calculateTalentCost(talent)).toBe(30); // 5 * 2 * 3
    });

    it("calculates cost for tier 1 talent", () => {
      const talent: Talent = {
        name: "Tier 1 Talent",
        tier: 1,
        ranked: false,
        ranks: 0,
        activation: false,
        rules: "Test",
      };

      expect(calculateTalentCost(talent)).toBe(5); // 5 * 1
    });

    it("calculates cost for high tier ranked talent", () => {
      const talent: Talent = {
        name: "High Tier Talent",
        tier: 5,
        ranked: true,
        ranks: 2,
        activation: false,
        rules: "Test",
      };

      expect(calculateTalentCost(talent)).toBe(50); // 5 * 5 * 2
    });
  });

  describe("calculateSpentXp", () => {
    describe("characteristics only", () => {
      it("should calculate cost for characteristics above base of 2", () => {
        const characteristics = {
          brawn: 3,
          agility: 2,
          intellect: 2,
          cunning: 2,
          willpower: 2,
          presence: 2,
        };

        // Brawn 3: for r = 3 to 3: 10*3 = 30
        const cost = calculateSpentXp(characteristics, {}, []);
        expect(cost).toBe(30);
      });

      it("should calculate cost for multiple characteristics above base", () => {
        const characteristics = {
          brawn: 4,
          agility: 3,
          intellect: 2,
          cunning: 2,
          willpower: 2,
          presence: 2,
        };

        // Brawn 4: 10*3 + 10*4 = 70
        // Agility 3: 10*3 = 30
        // Total: 100
        const cost = calculateSpentXp(characteristics, {}, []);
        expect(cost).toBe(100);
      });

      it("should not cost anything for characteristics at base of 2", () => {
        const characteristics = {
          brawn: 2,
          agility: 2,
          intellect: 2,
          cunning: 2,
          willpower: 2,
          presence: 2,
        };

        const cost = calculateSpentXp(characteristics, {}, []);
        expect(cost).toBe(0);
      });

      it("should not cost for characteristics below base", () => {
        const characteristics = {
          brawn: 1,
          agility: 1,
          intellect: 2,
          cunning: 2,
          willpower: 2,
          presence: 2,
        };

        const cost = calculateSpentXp(characteristics, {}, []);
        expect(cost).toBe(0);
      });
    });

    describe("characteristics with archetype base", () => {
      it("should use archetype characteristics as base instead of 2", () => {
        const characteristics = {
          brawn: 2,
          agility: 2,
          intellect: 3,
          cunning: 2,
          willpower: 2,
          presence: 3,
        };

        const archetype = {
          name: "Intellectual",
          type: "archetype",
          system: {
            characteristics: {
              brawn: 2,
              agility: 1,
              intellect: 3,
              cunning: 2,
              willpower: 2,
              presence: 2,
            },
          },
        } as unknown as Archetype;

        // Agility: 2 > 1 (archetype base), cost = 10*2 = 20
        // Presence: 3 > 2 (archetype base), cost = 10*3 = 30
        // Total: 50
        const cost = calculateSpentXp(characteristics, {}, [], archetype);
        expect(cost).toBe(50);
      });

      it("should calculate cost for characteristics above archetype base", () => {
        const characteristics = {
          brawn: 3,
          agility: 2,
          intellect: 4,
          cunning: 2,
          willpower: 2,
          presence: 3,
        };

        const archetype = {
          name: "Intellectual",
          type: "archetype",
          system: {
            characteristics: {
              brawn: 2,
              agility: 1,
              intellect: 3,
              cunning: 2,
              willpower: 2,
              presence: 2,
            },
          },
        } as unknown as Archetype;

        // Brawn: 3 > 2 (archetype base), cost = 10*3 = 30
        // Agility: 2 > 1 (archetype base), cost = 10*2 = 20
        // Intellect: 4 > 3 (archetype base), cost = 10*4 = 40
        // Presence: 3 > 2 (archetype base), cost = 10*3 = 30
        // Total: 120
        const cost = calculateSpentXp(characteristics, {}, [], archetype);
        expect(cost).toBe(120);
      });
    });

    describe("skills only", () => {
      it("should calculate cost for career skills", () => {
        const skills = {
          combat: {
            melee: {
              name: "Melee",
              characteristic: "brawn",
              rank: 2,
              career: true,
            },
          },
          general: {},
          magic: {},
          social: {},
          customKnowledge: {},
          custom: {},
        };

        // Career skill rank 2: 5*1 + 5*2 = 15
        const cost = calculateSpentXp({}, skills, []);
        expect(cost).toBe(15);
      });

      it("should calculate cost for non-career skills", () => {
        const skills = {
          combat: {
            melee: {
              name: "Melee",
              characteristic: "brawn",
              rank: 1,
              career: false,
            },
          },
          general: {},
          magic: {},
          social: {},
          customKnowledge: {},
          custom: {},
        };

        // Non-career skill rank 1: 5*1 + 5 = 10
        const cost = calculateSpentXp({}, skills, []);
        expect(cost).toBe(10);
      });

      it("should exclude skills from chosenCareerSkills", () => {
        const skills = {
          combat: {
            melee: {
              name: "Melee",
              characteristic: "brawn",
              rank: 1,
              career: true,
            },
          },
          general: {},
          magic: {},
          social: {},
          customKnowledge: {},
          custom: {},
        };

        // With chosenCareerSkills, rank 1 should be skipped
        const cost = calculateSpentXp({}, skills, [], undefined, ["Melee"]);
        expect(cost).toBe(0);
      });

      it("should exclude skills from chosenArchetypeSkills", () => {
        const skills = {
          general: {
            knowledge: {
              name: "Knowledge",
              characteristic: "intellect",
              rank: 1,
              career: false,
            },
          },
          combat: {},
          magic: {},
          social: {},
          customKnowledge: {},
          custom: {},
        };

        // With chosenArchetypeSkills, rank 1 should be skipped
        const cost = calculateSpentXp({}, skills, [], undefined, [], ["Knowledge"]);
        expect(cost).toBe(0);
      });

      it("should handle skills with partial ranks from career/archetype", () => {
        const skills = {
          combat: {
            melee: {
              name: "Melee",
              characteristic: "brawn",
              rank: 3,
              career: true,
            },
          },
          general: {},
          magic: {},
          social: {},
          customKnowledge: {},
          custom: {},
        };

        // Career skill rank 3, but only 1 rank is from career
        // Cost should be for ranks 2-3: 5*2 + 5*3 = 25
        const cost = calculateSpentXp({}, skills, [], undefined, ["Melee"]);
        expect(cost).toBe(25);
      });
    });

    describe("talents only", () => {
      it("includes ranked talents in spent XP calculation", () => {
        const talents: Talent[] = [
          {
            name: "Talent 1",
            tier: 2,
            ranked: true,
            ranks: 2,
            activation: false,
            rules: "Test",
          },
        ];

        const spent = calculateSpentXp({}, {}, talents);
        expect(spent).toBe(20); // 5 * 2 * 2
      });

      it("includes non-ranked talents in spent XP calculation", () => {
        const talents: Talent[] = [
          {
            name: "Talent 1",
            tier: 1,
            ranked: false,
            ranks: 0,
            activation: false,
            rules: "Test",
          },
          {
            name: "Talent 2",
            tier: 3,
            ranked: false,
            ranks: 0,
            activation: false,
            rules: "Test",
          },
        ];

        const spent = calculateSpentXp({}, {}, talents);
        expect(spent).toBe(20); // (5 * 1) + (5 * 3)
      });

      it("includes mixed talents in spent XP calculation", () => {
        const talents: Talent[] = [
          {
            name: "Ranked Talent",
            tier: 2,
            ranked: true,
            ranks: 3,
            activation: false,
            rules: "Test",
          },
          {
            name: "Non-ranked Talent",
            tier: 1,
            ranked: false,
            ranks: 0,
            activation: false,
            rules: "Test",
          },
        ];

        const spent = calculateSpentXp({}, {}, talents);
        expect(spent).toBe(35); // (5 * 2 * 3) + (5 * 1)
      });
    });

    describe("combined - characteristics, skills, and talents", () => {
      it("should calculate total XP spent correctly", () => {
        const characteristics = {
          brawn: 3,
          agility: 2,
          intellect: 2,
          cunning: 2,
          willpower: 2,
          presence: 2,
        };

        const skills = {
          combat: {
            melee: {
              name: "Melee",
              characteristic: "brawn",
              rank: 1,
              career: true,
            },
          },
          general: {},
          magic: {},
          social: {},
          customKnowledge: {},
          custom: {},
        };

        const talents: Talent[] = [
          {
            name: "Daring",
            tier: 1,
            ranked: false,
            ranks: 0,
            activation: false,
            rules: "",
          },
        ];

        // Brawn 3: 10*3 = 30
        // Melee rank 1 (career): 5*1 = 5
        // Daring: 5*1 = 5
        // Total: 40
        const cost = calculateSpentXp(characteristics, skills, talents);
        expect(cost).toBe(40);
      });

      it("should exclude career/archetype skills from XP calculation", () => {
        const characteristics = {
          brawn: 2,
          agility: 1,
          intellect: 3,
          cunning: 2,
          willpower: 2,
          presence: 2,
        };

        const skills = {
          combat: {
            melee: {
              name: "Melee",
              characteristic: "brawn",
              rank: 1,
              career: true,
            },
          },
          general: {
            knowledge: {
              name: "Knowledge",
              characteristic: "intellect",
              rank: 1,
              career: false,
            },
          },
          magic: {},
          social: {},
          customKnowledge: {},
          custom: {},
        };

        const archetype = {
          name: "Intellectual",
          type: "archetype",
          system: {
            characteristics: {
              brawn: 2,
              agility: 1,
              intellect: 3,
              cunning: 2,
              willpower: 2,
              presence: 2,
            },
          },
        } as unknown as Archetype;

        // All characteristics match archetype, so no cost
        // Melee is career and chosen, so no cost
        // Knowledge is archetype-chosen, so no cost
        // Total: 0
        const cost = calculateSpentXp(
          characteristics,
          skills,
          [],
          archetype,
          ["Melee"],
          ["Knowledge"]
        );
        expect(cost).toBe(0);
      });
    });

    describe("edge cases", () => {
      it("should handle empty inputs", () => {
        const cost = calculateSpentXp({}, {}, []);
        expect(cost).toBe(0);
      });

      it("should handle skills with rank 0", () => {
        const skills = {
          combat: {
            melee: {
              name: "Melee",
              characteristic: "brawn",
              rank: 0,
              career: true,
            },
          },
          general: {},
          magic: {},
          social: {},
          customKnowledge: {},
          custom: {},
        };

        const cost = calculateSpentXp({}, skills, []);
        expect(cost).toBe(0);
      });

      it("should handle null/undefined archetype by using base of 2", () => {
        const characteristics = {
          brawn: 3,
          agility: 2,
          intellect: 2,
          cunning: 2,
          willpower: 2,
          presence: 2,
        };

        // Should default to base of 2 for all characteristics
        // Brawn 3: 10*3 = 30
        const cost = calculateSpentXp(characteristics, {}, [], undefined);
        expect(cost).toBe(30);
      });
    });
  });
});

