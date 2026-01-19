"use client";

import { Moon, Sun, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const navItems = [
    { label: "About", href: "about" },
    { label: "Work", href: "work" },
    { label: "Projects", href: "projects" },
    { label: "Blogs", href: "blogs" },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 100; // Account for fixed header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="w-full px-6 py-4 md:py-2.5 flex items-center justify-between navbar-responsive">
      {/* Logo */}
      <div className="flex items-center gap-1 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <svg width="32" height="24" viewBox="0 0 32 24" fill="none" className="text-lime-accent">
          <path d="M2 4L6 20M10 4L14 20M18 4C18 4 22 8 22 12C22 16 18 20 18 20M26 4C26 4 30 8 30 12C30 16 26 20 26 20"
            stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span className="text-foreground text-xl font-semibold ml-1">Utkarsh</span>
      </div>

      {/* Navigation Menu */}
      <div className="hidden md:flex items-center gap-1 bg-card rounded-full px-2 py-1.5 border border-border">
        {navItems.map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            className="text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full px-4 py-2 text-sm font-medium"
            onClick={() => scrollToSection(item.href)}
          >
            {item.label}
          </Button>
        ))}
        <Button
          variant="ghost"
          className="text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full px-4 py-2 text-sm font-medium"
          onClick={() => scrollToSection("contact")}
        >
          Contact
        </Button>
      </div>

      {/* Right side icons */}
      <div className="flex items-center gap-3">
        <a
          href="https://github.com/utkarsh"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button
            variant="ghost"
            size="icon"
            className="text-foreground/80 hover:text-foreground rounded-full border border-border hover:bg-foreground/10 hover:border-lime-accent/50 transition-all duration-200"
          >
            <Github className="w-5 h-5" />
          </Button>
        </a>
        <Button
          variant="ghost"
          size="icon"
          className="text-foreground/80 hover:text-foreground rounded-full border border-border hover:bg-foreground/10 hover:border-lime-accent/50 transition-all duration-200"
          onClick={toggleTheme}
        >
          {theme === "dark" ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </Button>
      </div>
    </nav>
  );
}

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="w-full text-center border-b border-border" style={{ padding: "6px 16px" }}>
        <p className="text-sm text-muted-foreground">
          Portfolio Website
        </p>
      </div>
      <Navbar />
    </header>
  );
}
