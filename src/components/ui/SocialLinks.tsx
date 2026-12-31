import { GitHubIcon, LinkedInIcon, InstagramIcon } from "@/components/ui/SocialIcons";
import { portfolio } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
  className?: string;
  showLabels?: boolean;
}

export function SocialLinks({
  className,
  showLabels = false,
}: SocialLinksProps) {
  const items = [
    {
      name: "GitHub",
      href: portfolio.social.github,
      icon: GitHubIcon,
    },
    {
      name: "LinkedIn",
      href: portfolio.social.linkedin,
      icon: LinkedInIcon,
    },
    {
      name: "Instagram",
      href: portfolio.social.instagram,
      icon: InstagramIcon,
    },
  ];

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.name} profile`}
            className="group inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-3 py-2 text-text-secondary transition-colors duration-200 hover:border-accent/50 hover:text-text-primary"
          >
            <Icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-105" />
            {showLabels ? (
              <span className="font-mono text-xs uppercase tracking-wider">
                {item.name}
              </span>
            ) : null}
          </a>
        );
      })}
    </div>
  );
}
