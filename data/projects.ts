export interface Project {
    id: number;
    title: string;
    description: string;
    image: string;
    technologies: Technology[];
    liveUrl?: string;
    githubUrl?: string;
    status: "operational" | "development" | "maintenance";
}

export interface Technology {
    name: string;
    icon: string;
    color?: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "NotesBuddy",
        description: "A comprehensive study platform with notes, flashcards, quizzes, AI chatbot, and interactive learning tools",
        image: "/projects/notesbuddy.png",
        technologies: [
            { name: "Next.js", icon: "nextjs" },
            { name: "TypeScript", icon: "typescript" },
            { name: "React", icon: "react" },
            { name: "Vercel", icon: "vercel" },
            { name: "MongoDB", icon: "mongodb" },
            { name: "Tailwind", icon: "tailwind" },
            { name: "Prisma", icon: "prisma" },
            { name: "MDX", icon: "mdx" },
        ],
        liveUrl: "https://notesbuddy.app",
        githubUrl: "https://github.com/username/notesbuddy",
        status: "operational",
    },
    {
        id: 2,
        title: "Appwrite MCP Server",
        description: "Model Context Protocol server for seamless Appwrite database operations with 7 powerful tools and 99.9% success rate",
        image: "/projects/appwrite-mcp.png",
        technologies: [
            { name: "TypeScript", icon: "typescript" },
            { name: "Bun", icon: "bun" },
            { name: "Vercel", icon: "vercel" },
            { name: "Appwrite", icon: "appwrite" },
        ],
        liveUrl: "https://appwrite-mcp.dev",
        githubUrl: "https://github.com/username/appwrite-mcp",
        status: "operational",
    },
    {
        id: 3,
        title: "Portfolio Website",
        description: "A modern, responsive portfolio website built with Next.js and Tailwind CSS featuring dark mode and smooth animations",
        image: "/projects/portfolio.png",
        technologies: [
            { name: "Next.js", icon: "nextjs" },
            { name: "TypeScript", icon: "typescript" },
            { name: "Tailwind", icon: "tailwind" },
            { name: "Framer Motion", icon: "framer" },
        ],
        liveUrl: "https://portfolio.dev",
        githubUrl: "https://github.com/username/portfolio",
        status: "operational",
    },
];
