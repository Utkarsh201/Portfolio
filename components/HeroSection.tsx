import { Youtube, Linkedin, Mail, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const DiscordIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
  </svg>
);

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

export function HeroSection() {
  const socialLinks = [
    { icon: Youtube, href: "https://www.youtube.com/@ElectroCode2010", label: "YouTube" },
    { icon: XIcon, href: "https://x.com/utkarsh_xdd", label: "X" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/utkarsh-2010-gupta", label: "LinkedIn" },
    { icon: DiscordIcon, href: "https://discord.com/users/842732367268937749", label: "Discord" },
    { icon: Mail, href: "mailto:utkarsh7777gmail.com", label: "Gmail" },
    { icon: Github, href: "https://github.com/Utkarsh201", label: "GitHub" },
  ];

  return (
    <section id="about" className="w-full px-6 py-16">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-12">
        {/* Left: Text Content */}
        <div className="flex-1">
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Utkarsh Gupta
          </h1>

          {/* Tagline */}
          <p className="text-foreground/80 text-lg mb-8">
            <span className="text-yellow-banner dark:text-yellow-banner">
              You miss 100% of the shots you don&apos;t take
            </span>
          </p>

          {/* Social Icons */}
          <div className="flex flex-wrap items-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.label}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full border border-foreground/30 hover:bg-foreground/10 hover:border-lime-accent transition-all duration-200 h-12 w-12 text-foreground hover:text-lime-accent"
                  >
                    <Icon className="w-6 h-6" strokeWidth={1.5} />
                  </Button>
                </a>
              );
            })}
          </div>
        </div>

        {/* Right: Profile Image */}
        <div className="hidden md:block flex-shrink-0">
          <img
            src="/profile.png"
            alt="Utkarsh Gupta"
            className="w-52 h-52 lg:w-64 lg:h-64 rounded-full object-cover border-4 border-foreground/20 shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
