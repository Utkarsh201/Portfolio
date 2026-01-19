"use client";

export function HeroSection() {
  return (
    <section id="about" className="w-full px-6 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Utkarsh Gupta
        </h1>

        {/* Tagline */}
        <p className="text-foreground/80 text-lg mb-6">
          <span className="text-yellow-banner dark:text-yellow-banner">
            Eat, Sleep, Code and Repeat
          </span>
        </p>
      </div>
    </section>
  );
}
