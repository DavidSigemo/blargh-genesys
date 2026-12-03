import { Weapon } from "./weapon";

export interface SystemData {
  species?: string;
  career?: string;
  player?: string;
  soakValue?: number;
  wounds?: { threshold: number; current: number };
  strain?: { threshold: number; current: number };
  defense?: { ranged: number; melee: number };
  characteristics?: Record<string, number>;
  skills?: Record<string, Record<string, any>>;
  weapons?: Array<Weapon>;
  biography?: {
    motivations?: {
      strength?: { title: string; description: string };
      flaw?: { title: string; description: string };
      desire?: { title: string; description: string };
      fear?: { title: string; description: string };
    };
    illustration?: string;
    description?: {
      gender?: string;
      age?: string;
      height?: string;
      build?: string;
      hair?: string;
      eyes?: string;
      notableFeatures?: string;
    };
    archetypeAbilities?: string;
    equipment?: {
      money?: string;
      weaponsArmor?: string;
      personalGear?: string;
    };
    criticalInjuries?: Array<{
      severities: number[];
      result: string;
    }>;
  };
}

export interface Actor {
  name: string;
  system: SystemData;
}
