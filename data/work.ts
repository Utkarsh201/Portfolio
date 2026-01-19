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
        company: "Tech Company",
        role: "Senior Software Engineer",
        timeline: "Jan 2024 - Present",
        description: "Leading development of scalable web applications using modern technologies. Collaborated with cross-functional teams to deliver high-quality products on time.",
        technologies: ["React", "TypeScript", "Node.js", "AWS"],
    },
    {
        id: 2,
        company: "Startup Inc",
        role: "Full Stack Developer",
        timeline: "Jun 2022 - Dec 2023",
        description: "Built and maintained multiple client-facing applications. Implemented CI/CD pipelines and improved deployment efficiency by 40%.",
        technologies: ["Next.js", "PostgreSQL", "Docker", "GraphQL"],
    },
    {
        id: 3,
        company: "Digital Agency",
        role: "Frontend Developer",
        timeline: "Mar 2021 - May 2022",
        description: "Developed responsive and accessible web interfaces for various clients. Mentored junior developers and established coding standards.",
        technologies: ["React", "CSS", "JavaScript", "Figma"],
    },
];
