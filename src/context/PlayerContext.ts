import { Archetype } from "@/types/archetype";
import { Career } from "@/types/career";
import { Actor, PlayerSystemData } from "@/types/actor";
import { createContext } from "react";

interface PlayerContextType {
  actor: Actor<PlayerSystemData>;
  career?: Career;
  archetype?: Archetype;
  chosenCareerSkills?: string[];
  chosenArchetypeSkills?: string[];
  currentTab: "stats" | "biography" | "talents";
}

export const PlayerContext = createContext<PlayerContextType>({} as PlayerContextType);
