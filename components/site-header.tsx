import { Badge } from "@/components/ui/badge";

type SiteHeaderProps = {
  title: string;
  description: string;
  eyebrow: string;
};

export function SiteHeader({ title, description, eyebrow }: SiteHeaderProps) {
  return (
    <header className="space-y-5">
      <Badge variant="secondary">{eyebrow}</Badge>
      <div className="max-w-3xl space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
      </div>
    </header>
  );
}
