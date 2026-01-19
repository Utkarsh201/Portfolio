"use client";

import { Clock, Bell } from "lucide-react";

export function BlogsSection() {
    return (
        <section id="blogs" className="w-full px-6 py-16">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <div className="mb-12">
                    <p className="text-lime-accent text-sm font-medium mb-2">Articles</p>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                        Blogs
                    </h2>
                </div>

                {/* Coming Soon Card */}
                <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-5">
                        <div className="absolute inset-0" style={{
                            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
                            backgroundSize: '40px 40px'
                        }} />
                    </div>

                    {/* Content */}
                    <div className="relative px-8 py-16 md:py-24 flex flex-col items-center justify-center text-center">
                        {/* Icon */}
                        <div className="mb-6 p-4 rounded-full bg-lime-accent/10 border border-lime-accent/20">
                            <Clock className="w-8 h-8 text-lime-accent" />
                        </div>

                        {/* Title */}
                        <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                            Coming Soon
                        </h3>

                        {/* Description */}
                        <p className="text-muted-foreground max-w-md mb-8">
                            I&apos;m working on some exciting blog posts about web development,
                            technology, and my experiences as a developer. Stay tuned!
                        </p>

                        {/* Newsletter Signup Placeholder */}
                        <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md">
                            <div className="flex-1 w-full">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    disabled
                                    className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-muted-foreground placeholder:text-muted-foreground/50 cursor-not-allowed"
                                />
                            </div>
                            <button
                                disabled
                                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-lime-accent/20 text-lime-accent font-medium cursor-not-allowed opacity-60"
                            >
                                <Bell className="w-4 h-4" />
                                Notify Me
                            </button>
                        </div>

                        {/* Status Badge */}
                        <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
                            <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                            Under Construction
                        </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -top-20 -right-20 w-40 h-40 bg-lime-accent/10 rounded-full blur-3xl" />
                    <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl" />
                </div>
            </div>
        </section>
    );
}
