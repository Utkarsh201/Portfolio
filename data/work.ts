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
        company: "Programming Club",
        role: "Backend Developer",
        timeline: "January 2026 - March 2026",
        description: "Engineered a <strong class=\"text-foreground font-medium\">centralized web platform</strong> for KNIT’s annual technical fest, <strong class=\"text-foreground font-medium\">automating registration and financial tracking</strong>. Scaled to support over <strong class=\"text-foreground font-medium\">1,000 active users</strong> and process more than <strong class=\"text-foreground font-medium\">100 daily transactions</strong>. Architected a secure, <strong class=\"text-foreground font-medium\">high-availability verification pipeline</strong> utilizing <strong class=\"text-foreground font-medium\">AWS S3</strong> for automated receipt validation and a <strong class=\"text-foreground font-medium\">Redis-based message queue</strong> for asynchronous OTP authentication during peak traffic.",
        technologies: ["React", "Nodejs", "Redis", "AWS", "MongoDB"],
    },
];
