"use client";

import { useEffect, useState } from "react";
import { FileDown, Menu } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MobileMenu, type NavItem } from "./MobileMenu";

const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Achievements", href: "#achievements", id: "achievements" },
  { label: "Certifications", href: "#certifications", id: "certifications" },
  { label: "Contact", href: "#contact", id: "contact" },
];

interface NavbarProps {
  hasResume: boolean;
}

export function Navbar({ hasResume }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const resumeHref = hasResume
    ? portfolio.personal.resume
    : `mailto:${portfolio.personal.email}?subject=${encodeURIComponent("Resume Request — Theo A")}`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          {/* Left: Brand */}
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-text-primary transition-colors hover:text-accent"
          >
            {portfolio.personal.shortName}
          </a>

          {/* Right: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-1 font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-200 ${
                    isActive
                      ? "text-accent"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-px bg-accent"
                    />
                  ) : null}
                </a>
              );
            })}

            <ThemeToggle />

            <a
              href={resumeHref}
              download={hasResume ? "Theo-A-Resume.pdf" : undefined}
              className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-text-primary transition-colors duration-200 hover:border-accent/60 hover:bg-surface-hover hover:text-accent"
            >
              <FileDown className="h-3.5 w-3.5" />
              Resume
            </a>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border text-text-primary transition-colors hover:border-accent/60 cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={NAV_ITEMS}
        activeSection={activeSection}
        hasResume={hasResume}
      />
    </>
  );
}
