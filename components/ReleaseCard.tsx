import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface ReleaseCardProps {
  title: string;
  version?: string;
  items: string[];
}

export function ReleaseCard({ title, version, items }: ReleaseCardProps) {
  const isFeatureSection = !version && (title === "Seed Features" || title === "Bug Fixes" || title === "Drizzle Studio updates");
  
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <CardTitle className={`text-base font-semibold ${isFeatureSection ? "text-lime-accent" : "text-card-foreground"}`}>
          {title}{" "}
          {version && (
            <a href="#" className="text-yellow-banner underline underline-offset-2 hover:text-yellow-600 dark:hover:text-yellow-400">
              {version}
            </a>
          )}{" "}
          {version && <span className="text-card-foreground/80">release</span>}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <ul className="space-y-1.5">
          {items.map((item, index) => (
            <li key={index} className="text-card-foreground/70 text-sm flex items-start gap-2">
              <span className="text-card-foreground/50 mt-0.5">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
