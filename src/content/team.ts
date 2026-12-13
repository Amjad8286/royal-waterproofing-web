import type { TeamMember } from "@/types/content";

/**
 * The people who run projects, from the company profile ("Organization &
 * Leadership", 2026). Names and roles as the profile gives them; each line is
 * the role restated, nothing added. Their phone numbers are deliberately not
 * shown — enquiries go to the company number. Shown as initials: never use
 * stock photos of people as staff, and add real photos only with consent.
 *
 * Still to confirm (pendingFacts → team): that each person is happy to be named.
 */
export const team: TeamMember[] = [
  {
    id: "wahid-mirza",
    name: "Wahid Mirza",
    role: "Owner",
    bio: "Responsible for all projects.",
    initials: "WM",
    placeholder: false,
  },
  {
    id: "deepak-chaturvedi",
    name: "Deepak Chaturvedi",
    role: "Key person, all projects",
    bio: "Works across all projects.",
    initials: "DC",
    placeholder: false,
  },
  {
    id: "imran-solanki",
    name: "Imran Solanki",
    role: "Director, all projects",
    bio: "Directs work across all projects.",
    initials: "IS",
    placeholder: false,
  },
  {
    id: "pappu-singh",
    name: "Pappu Singh",
    role: "Senior Project Manager",
    bio: "Plans projects, allocates resources and coordinates with clients.",
    initials: "PS",
    placeholder: false,
  },
  {
    id: "dulharchand",
    name: "Dulharchand",
    role: "Project Manager",
    bio: "Plans projects, allocates resources and coordinates with clients.",
    initials: "D",
    placeholder: false,
  },
];
