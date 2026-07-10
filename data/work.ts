export interface WorkExperience {
    id: number;
    company: string;
    logo?: string;
    role: string;
    timeline: string;
    description: string;
    technologies?: string[];
}

export const workExperiences: WorkExperience[] = [
    {
        id: 1,
        company: "",
        role: "Backend Developer",
        timeline: "January 2026 - March 2026",
        description: "Leading development of scalable web applications using modern technologies. Collaborated with cross-functional teams to deliver high-quality products on time.",
        technologies: ["React", "TypeScript", "Node.js", "AWS"],
    },
];
