"use client";

import { workExperiences } from "@/data/work";
import { Briefcase } from "lucide-react";

export function WorkSection() {
    return (
        <section id="work" className="w-full px-6 py-16">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <div className="mb-12">
                    <p className="text-lime-accent text-sm font-medium mb-2">Experience</p>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                        Work
                    </h2>
                </div>

                {/* Work Timeline */}
                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

                    {/* Work Items */}
                    <div className="space-y-12">
                        {workExperiences.map((experience, index) => (
                            <div key={experience.id} className="relative pl-12 md:pl-16">
                                {/* Timeline Dot */}
                                <div className="absolute left-0 md:left-2 top-1 w-8 h-8 md:w-8 md:h-8 rounded-full bg-card border-2 border-lime-accent flex items-center justify-center">
                                    <Briefcase className="w-4 h-4 text-lime-accent" />
                                </div>

                                {/* Content Card */}
                                <div className="bg-card border border-border rounded-xl p-6 hover:border-lime-accent/50 transition-colors">
                                    {/* Company & Timeline */}
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                                        <h3 className="text-xl font-semibold text-foreground">
                                            {experience.company}
                                        </h3>
                                        <span className="text-sm text-muted-foreground font-medium px-3 py-1 bg-muted rounded-full w-fit">
                                            {experience.timeline}
                                        </span>
                                    </div>

                                    {/* Role */}
                                    <p className="text-lime-accent font-medium mb-3">
                                        {experience.role}
                                    </p>

                                    {/* Description */}
                                    <p 
                                        className="text-muted-foreground text-sm leading-relaxed mb-4"
                                        dangerouslySetInnerHTML={{ __html: experience.description }}
                                    />

                                    {/* Technologies */}
                                    {experience.technologies && (
                                        <div className="flex flex-wrap gap-2">
                                            {experience.technologies.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="text-xs px-2.5 py-1 bg-muted text-muted-foreground rounded-md"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
