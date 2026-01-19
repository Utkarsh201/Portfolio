"use client";

import { projects } from "@/data/projects";
import { Globe, Github, ArrowRight } from "lucide-react";
import Image from "next/image";

// Technology icon component
function TechIcon({ icon, name }: { icon: string; name: string }) {
    const iconMap: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
        nextjs: {
            bg: "bg-black dark:bg-white",
            text: "text-white dark:text-black",
            icon: <span className="text-xs font-bold">N</span>,
        },
        typescript: {
            bg: "bg-blue-600",
            text: "text-white",
            icon: <span className="text-xs font-bold">TS</span>,
        },
        react: {
            bg: "bg-cyan-500",
            text: "text-white",
            icon: <span className="text-xs">⚛</span>,
        },
        vercel: {
            bg: "bg-black dark:bg-white",
            text: "text-white dark:text-black",
            icon: <span className="text-xs">▲</span>,
        },
        mongodb: {
            bg: "bg-green-600",
            text: "text-white",
            icon: <span className="text-xs">🍃</span>,
        },
        tailwind: {
            bg: "bg-cyan-400",
            text: "text-white",
            icon: <span className="text-xs">💨</span>,
        },
        prisma: {
            bg: "bg-slate-800",
            text: "text-white",
            icon: <span className="text-xs">◮</span>,
        },
        mdx: {
            bg: "bg-yellow-500",
            text: "text-black",
            icon: <span className="text-xs font-bold">M+</span>,
        },
        bun: {
            bg: "bg-orange-200",
            text: "text-orange-800",
            icon: <span className="text-xs">🥟</span>,
        },
        appwrite: {
            bg: "bg-pink-500",
            text: "text-white",
            icon: <span className="text-xs font-bold">A</span>,
        },
        framer: {
            bg: "bg-purple-600",
            text: "text-white",
            icon: <span className="text-xs font-bold">F</span>,
        },
    };

    const config = iconMap[icon] || {
        bg: "bg-gray-500",
        text: "text-white",
        icon: <span className="text-xs">{name.charAt(0)}</span>,
    };

    return (
        <div
            className={`w-8 h-8 rounded-lg ${config.bg} ${config.text} flex items-center justify-center`}
            title={name}
        >
            {config.icon}
        </div>
    );
}

// Status badge component
function StatusBadge({ status }: { status: string }) {
    const statusConfig = {
        operational: { color: "bg-green-500", text: "All Systems Operational" },
        development: { color: "bg-yellow-500", text: "In Development" },
        maintenance: { color: "bg-orange-500", text: "Under Maintenance" },
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.operational;

    return (
        <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${config.color}`} />
            <span className="text-sm text-muted-foreground">{config.text}</span>
        </div>
    );
}

export function ProjectsSection() {
    return (
        <section id="projects" className="w-full px-6 py-16">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <div className="mb-12">
                    <p className="text-lime-accent text-sm font-medium mb-2">Featured</p>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                        Projects
                    </h2>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-lime-accent/50 transition-all duration-300"
                        >
                            {/* Project Image */}
                            <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-to-br from-purple-600/20 via-fuchsia-500/20 to-pink-500/20">
                                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent z-10" />
                                {/* Placeholder gradient background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-fuchsia-500 to-pink-500 opacity-50" />
                                {/* Mockup UI overlay */}
                                <div className="absolute inset-4 rounded-lg bg-card/80 backdrop-blur-sm border border-border/50 p-4 flex flex-col">
                                    <div className="flex gap-1.5 mb-3">
                                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                                    </div>
                                    <div className="flex-1 flex items-center justify-center">
                                        <p className="text-xl md:text-2xl font-bold text-foreground/80">
                                            {project.title}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Project Content */}
                            <div className="p-6">
                                {/* Title & Links */}
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-xl font-semibold text-foreground">
                                        {project.title}
                                    </h3>
                                    <div className="flex items-center gap-2">
                                        {project.liveUrl && (
                                            <a
                                                href={project.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                                            >
                                                <Globe className="w-5 h-5" />
                                            </a>
                                        )}
                                        {project.githubUrl && (
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                                            >
                                                <Github className="w-5 h-5" />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                {/* Description */}
                                <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                                    {project.description}
                                </p>

                                {/* Technologies */}
                                <div className="mb-4">
                                    <p className="text-xs text-muted-foreground mb-2">Technologies</p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies.slice(0, 8).map((tech) => (
                                            <TechIcon key={tech.name} icon={tech.icon} name={tech.name} />
                                        ))}
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="flex items-center justify-between pt-4 border-t border-border">
                                    <StatusBadge status={project.status} />
                                    <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors group/btn">
                                        View Details
                                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
