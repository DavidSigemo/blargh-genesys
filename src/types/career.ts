export interface CareerSystem extends Record<string, unknown> {
  description: string;
  careerSkills: string[];
}

export interface Career extends Item<CareerSystem> {
  type: "career";
}
