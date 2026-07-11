export type SkillCategory = "hard" | "soft" | "practical";

export interface SkillNode {
  id: string;
  label: string;
  category: SkillCategory;
  level: number; // 0 to 100
  description: string;
  connections: string[]; // Connected skill IDs
  x?: number;
  y?: number;
  fx?: number | null;
  fy?: number | null;
}

export interface UserProfile {
  name: string;
  idCode: string;
  role: string;
  avatar: string;
  bio: string;
  createdDate: string;
  quantumScore: number; // calculated cognitive alignment index
}
