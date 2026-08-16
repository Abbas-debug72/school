export type Division = {
  slug: string;
  name: string;
  grades: string;
  seed: string;
  tagline: string;
  description: string;
  programs: string[];
};

export const DIVISIONS: Division[] = [
  {
    slug: "lower-school",
    name: "Lower School",
    grades: "Kindergarten – Grade 5",
    seed: "hawthorne-lower",
    tagline: "Wonder first",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    programs: ["Phonics & early literacy", "Hands-on math", "Art, music & movement", "Nature study"],
  },
  {
    slug: "middle-school",
    name: "Middle School",
    grades: "Grade 6 – Grade 8",
    seed: "hawthorne-middle",
    tagline: "Find your footing",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    programs: ["Advisory program", "Integrated science lab", "World languages", "Debate & public speaking"],
  },
  {
    slug: "upper-school",
    name: "Upper School",
    grades: "Grade 9 – Grade 12",
    seed: "hawthorne-upper",
    tagline: "Learn to lead",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    programs: ["Advanced placement", "Independent research", "College counseling", "Capstone projects"],
  },
];

export function featuredDivisions(count = 3): Division[] {
  return DIVISIONS.slice(0, count);
}
