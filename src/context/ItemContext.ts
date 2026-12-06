import { Archetype } from "@/types/archetype";
import { Career } from "@/types/career";
import { createContext } from "react";

interface ItemContextType {
  career?: Career;
  archetype?: Archetype;
  chosenCareerSkills?: string[];
  chosenArchetypeSkills?: string[];
}

export const ItemContext = createContext<ItemContextType | null>(null);
