import { Experience } from "./experience";
import { Weapon } from "./weapon";
import { Talent } from "./talent";
import { Career } from "./career";
import { Archetype } from "./archetype";

export interface PlayerSystemData extends Record<string, unknown> {
  species?: string;
  career?: string;
  player?: string;
  soakValue?: number;
  wounds?: { threshold: number; current: number };
  strain?: { threshold: number; current: number };
  defense?: { ranged: number; melee: number };
  characteristics?: Record<string, number>;
  skills?: Record<string, Record<string, any>>;
  chosenCareerSkills?: string[];
  chosenArchetypeSkills?: string[];
  weapons?: Array<Weapon>;
  experience?: Experience;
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
  talents?: Array<Talent>;
}

export interface VehicleGeneral {
  handling: number;
  maxSpeed: number;
  silhouette: number;
}

export interface VehicleDefense {
  defense: number;
  armor: number;
  hullTraumaThreshold: number;
  systemStrainThreshold: number;
}

export interface VehicleWeapon {
  name: string;
  damage: string;
  crit: string;
  range: string;
  fireArc: string;
  special: string;
}

export interface VehicleOffense {
  weapons: Array<VehicleWeapon>;
}

export interface VehicleComponents {
  brakes: boolean;
  defenses: boolean;
  hull: boolean;
  navigation: boolean;
  propulsion: boolean;
  weapons: boolean;
}

export interface VehicleSystemData extends Record<string, unknown> {
  description: string;

  general: VehicleGeneral;
  defense: VehicleDefense;
  offense: VehicleOffense;
  components: VehicleComponents;
}

/**
 * Complete Actor document type with all Foundry properties and Genesys custom data.
 * This is the single source of truth for actor types.
 */
export interface Actor<TSystem extends object = PlayerSystemData | VehicleSystemData>
  extends foundry.abstract.Document {
  // Foundry core properties
  id: string;
  _id: string;
  name: string;
  type: string;
  img: string | null;

  ownership: Record<string, number>;

  // Custom Genesys data
  system: TSystem;

  // Document properties
  _source: Record<string, unknown>;
  uuid: string;
  documentName: string;

  // Collections
  items?: EmbeddedCollection<Career | Archetype>;

  // Custom methods
  createEmbeddedDocuments(
    embeddedName: string,
    data: Record<string, unknown>[],
    options?: Record<string, unknown>
  ): Promise<Item<Record<string, unknown>>[]>;

  deleteEmbeddedDocuments(
    embeddedName: string,
    ids: string[],
    options?: Record<string, unknown>
  ): Promise<string[]>;
}
