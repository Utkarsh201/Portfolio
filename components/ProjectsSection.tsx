"use client";

import { useState } from "react";
import { projects, Project } from "@/data/projects";
import { Globe, Github, ArrowRight } from "lucide-react";
import Image from "next/image";

// Project Modal Component
function ProjectModal({
    project,
    onClose,
}: {
    project: Project;
    onClose: () => void;
}) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

            {/* Modal */}
            <div
                className="relative bg-card border border-border rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in-95 duration-200 scrollbar-none"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Project Image */}
                <div className="relative h-56 md:h-64 overflow-hidden rounded-t-3xl bg-gradient-to-br from-[#3ECF8E]/20 via-[#3ECF8E]/10 to-[#2ab876]/20">
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent z-[1]" />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#3ECF8E] via-[#34b87d] to-[#2ab876] opacity-40" />
                    <div className="absolute inset-4 rounded-lg bg-card/80 backdrop-blur-sm border border-border/50 p-4 flex flex-col">
                        <div className="flex gap-1.5 mb-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                        </div>
                        <div className="flex-1 flex items-center justify-center">
                            <p className="text-xl md:text-2xl font-bold text-foreground/80 text-center">
                                {project.title}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Modal Content */}
                <div className="p-6 md:p-8">
                    {/* Title */}
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                        {project.title}
                    </h3>

                    {/* Detailed Description */}
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                        {project.detailedDescription || project.description}
                    </p>

                    {/* Technologies */}
                    {project.technologies.length > 0 && (
                        <div className="mb-6">
                            <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider font-medium">
                                Tech Stack
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {project.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="text-xs px-3 py-1.5 bg-muted text-muted-foreground rounded-lg font-medium"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Links */}
                    {(project.liveUrl || project.githubUrl) && (
                        <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                            {project.liveUrl && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-lime-accent text-background font-medium text-sm hover:bg-lime-accent-dark transition-colors"
                                >
                                    <Globe className="w-4 h-4" />
                                    Visit Website
                                </a>
                            )}
                            {project.githubUrl && (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted text-foreground font-medium text-sm hover:bg-muted/80 transition-colors border border-border"
                                >
                                    <Github className="w-4 h-4" />
                                    View Source
                                </a>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export function ProjectsSection() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    return (
        <>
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
                                className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-lime-accent/50 transition-all duration-300 cursor-pointer"
                                onClick={() => setSelectedProject(project)}
                            >
                                {/* Project Image */}
                                <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-to-br from-[#3ECF8E]/20 via-[#3ECF8E]/10 to-[#2ab876]/20">
                                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent z-10" />
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#3ECF8E] via-[#34b87d] to-[#2ab876] opacity-40" />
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
                                    {/* Title */}
                                    <h3 className="text-xl font-semibold text-foreground mb-3">
                                        {project.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                                        {project.description}
                                    </p>

                                    {/* Technologies */}
                                    {project.technologies.length > 0 && (
                                        <div className="mb-4">
                                            <div className="flex flex-wrap gap-2">
                                                {project.technologies.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="text-xs px-2.5 py-1 bg-muted text-muted-foreground rounded-md font-medium"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Footer */}
                                    <div className="flex items-center justify-end pt-4 border-t border-border">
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

            {/* Project Modal */}
            {selectedProject && (
                <ProjectModal
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}
        </>
    );
}
