export interface SkillGroup {
  title: string;
  items: string[];
}

export const frontendSkills: SkillGroup = {
  title: "Frontend",
  items: ["React", "Next.js", "TypeScript", "JavaScript", "Astro", "HTML", "CSS"],
};

export const backendSkills: SkillGroup = {
  title: "Backend y APIs",
  items: ["NestJS", "Node.js", "APIs REST", "JSON", "C#"],
};

export const toolSkills: SkillGroup = {
  title: "Herramientas",
  items: ["Git", "GitHub", "n8n", "IA aplicada al desarrollo"],
};

export const skills: SkillGroup[] = [frontendSkills, backendSkills, toolSkills];
