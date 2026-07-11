"use client";

import { Moon, Sun, Github, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const navItems = [
    { label: "About", href: "about" },
    { label: "Work", href: "work" },
    { label: "Projects", href: "projects" },
    // { label: "Blogs", href: "blogs" },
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
      {/* Resume Button */}
      <a
        href="https://drive.google.com/file/d/1AwqV21Yro2o-r6W9UscwqlfPana01c1t/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 cursor-pointer px-4 py-2 rounded-full border border-border bg-card hover:border-lime-accent hover:bg-lime-accent/10 transition-all duration-200 hover:scale-105 active:scale-95 group"
      >
        <FileText className="w-5 h-5 text-lime-accent group-hover:animate-pulse" strokeWidth={1.5} />
        <span className="text-foreground text-xl font-medium group-hover:text-lime-accent transition-colors duration-200">Resume</span>
      </a>

      {/* Navigation Menu */}
      <div className="hidden md:flex items-center gap-1 bg-card rounded-full px-2 py-1.5 border border-border">
        {navItems.map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            className="text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full px-4 py-2 text-xl font-medium"
            onClick={() => scrollToSection(item.href)}
          >
            {item.label}
          </Button>
        ))}
        <Button
          variant="ghost"
          className="text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full px-4 py-2 text-xl font-medium"
          onClick={() => scrollToSection("contact")}
        >
          Contact
        </Button>
      </div>

      {/* Right side icons */}
      <div className="flex items-center gap-3">
        <a
          href="https://github.com/Utkarsh201/Portfolio"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full border border-foreground/30 hover:bg-foreground/10 hover:border-lime-accent transition-all duration-200 h-12 w-12 text-foreground hover:text-lime-accent"
          >
            <Github className="w-6 h-6" strokeWidth={1.5} />
          </Button>
        </a>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full border border-foreground/30 hover:bg-foreground/10 hover:border-lime-accent transition-all duration-200 h-12 w-12 text-foreground hover:text-lime-accent"
          onClick={toggleTheme}
        >
          {theme === "dark" ? (
            <Sun className="w-6 h-6" strokeWidth={1.5} />
          ) : (
            <Moon className="w-6 h-6" strokeWidth={1.5} />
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
        </p>
      </div>
      <Navbar />
    </header>
  );
}
