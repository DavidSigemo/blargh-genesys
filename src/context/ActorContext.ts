import { Archetype } from "@/types/archetype";
import { Career } from "@/types/career";
import { Actor } from "@/types/actor";
import { createContext } from "react";

interface ActorContextType {
  actor: Actor;
  career?: Career;
  archetype?: Archetype;
  chosenCareerSkills?: string[];
  chosenArchetypeSkills?: string[];
  currentTab: "stats" | "biography" | "talents";
}

export const ActorContext = createContext<ActorContextType>({} as ActorContextType);
