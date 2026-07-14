export type StoryCategory =
  | "school_memory"
  | "achievement_trivia";

export const STORY_CATEGORIES: {
  value: StoryCategory;
  label: string;
  emoji: string;
}[] = [
  {
    value: "achievement_trivia",
    label: "Life after school — adventures, wins & wild trivia!",
    emoji: "🚀",
  },
  {
    value: "school_memory",
    label: "Back at Stanes — funny, chaotic, or never-forgotten",
    emoji: "🏫",
  },
];

export const ACHIEVEMENT_NUDGES = [
  "Climbed a mountain 🏔️",
  "Met someone famous ✨",
  "A trip that went off the rails 🌍",
  "Won something you didn't expect 🏆",
  "A near-disaster turned great story 😅",
  "Dinner with a celebrity 🍽️",
];

export const MAX_STORY_LENGTH = 800;

export interface SubmissionPayload {
  name: string;
  category: StoryCategory;
  story: string;
}

export interface SubmissionResponse {
  success: boolean;
  message?: string;
  error?: string;
}
