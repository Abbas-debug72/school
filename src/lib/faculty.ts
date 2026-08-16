export type FacultyMember = {
  slug: string;
  name: string;
  role: string;
  subjects: string[];
  credentials: string[];
  seed: string;
  bio: string;
};

export const FACULTY: FacultyMember[] = [
  {
    slug: "elena-whitfield",
    name: "Elena Whitfield",
    role: "Head of Lower School",
    subjects: ["Early literacy", "Human development"],
    credentials: ["M.Ed., Early Childhood", "25 yrs teaching"],
    seed: "hawthorne-faculty-1",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    slug: "thomas-greene",
    name: "Thomas Greene",
    role: "Head of Middle School",
    subjects: ["Mathematics", "Advisory"],
    credentials: ["M.A. Mathematics", "National Board Certified"],
    seed: "hawthorne-faculty-2",
    bio: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    slug: "priya-nair",
    name: "Priya Nair",
    role: "Head of Upper School",
    subjects: ["Biology", "Independent research"],
    credentials: ["Ph.D. Molecular Biology", "AP Biology lead"],
    seed: "hawthorne-faculty-3",
    bio: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    slug: "marcus-avila",
    name: "Marcus Avila",
    role: "Director of College Counseling",
    subjects: ["College admission", "Financial aid"],
    credentials: ["M.Ed., Higher Education", "18 yrs counseling"],
    seed: "hawthorne-faculty-4",
    bio: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
];

export function featuredFaculty(count = 3): FacultyMember[] {
  return FACULTY.slice(0, count);
}
