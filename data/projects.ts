export interface Project {
    id: number;
    title: string;
    description: string;
    detailedDescription?: string;
    image: string;
    technologies: string[];
    liveUrl?: string;
    githubUrl?: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "Rubik's Cube Solver – using Korf's IDA* Algorithm",
        description: "Modeled a virtual Rubik's Cube (3x3) using three distinct classes and standard data structures in C++",
        detailedDescription: "Modeled a virtual Rubik's Cube (3x3) using three distinct classes and standard data structures in C++. Achieved a solving time of under 3 seconds for a Rubik's Cube jumbled 8 times utilizing BFS, DFS, and IDDFS algorithms. Implemented the Korf's IDA* algorithm for optimal solving performance with pattern database heuristics.",
        image: "/rubiks-cube.jpg",
        technologies: ["C++", "Data Structures", "Algorithms", "IDA*", "Object Oriented Programming"],
        githubUrl: "https://github.com/Utkarsh201/Rubix-Cube.git",
    },
    {
        id: 2,
        title: "Appwrite MCP Server",
        description: "Model Context Protocol server for seamless Appwrite database operations with 7 powerful tools and 99.9% success rate",
        detailedDescription: "Model Context Protocol server for seamless Appwrite database operations with 7 powerful tools and 99.9% success rate. Built with TypeScript and Bun runtime for high-performance server-side execution. Deployed on Vercel with Appwrite as the backend database, enabling seamless integration with AI assistants and development workflows.",
        image: "/projects/appwrite-mcp.png",
        technologies: ["TypeScript", "Bun", "Vercel", "Appwrite"],
        liveUrl: "https://appwrite-mcp.dev",
        githubUrl: "https://github.com/username/appwrite-mcp",
    },
    {
        id: 3,
        title: "Portfolio Website",
        description: "A modern, responsive portfolio website built with Next.js and Tailwind CSS featuring dark mode and smooth animations",
        detailedDescription: "A modern, responsive portfolio website built with Next.js and Tailwind CSS featuring dark mode and smooth animations. Includes sections for work experience, projects, blog posts, and a contact form. Designed with a focus on performance, accessibility, and clean aesthetics using Framer Motion for fluid transitions.",
        image: "/projects/portfolio.png",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
        liveUrl: "https://portfolio.dev",
        githubUrl: "https://github.com/username/portfolio",
    },
];
