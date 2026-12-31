"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileDown, X } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
  activeSection: string;
  hasResume: boolean;
}

export function MobileMenu({
  isOpen,
  onClose,
  navItems,
  activeSection,
  hasResume,
}: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const resumeHref = hasResume
    ? portfolio.personal.resume
    : `mailto:${portfolio.personal.email}?subject=${encodeURIComponent("Resume Request — Theo A")}`;

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md lg:hidden"
        >
          <div className="flex h-16 items-center justify-between border-b border-border px-5 sm:px-8">
            <span className="font-display text-lg font-semibold tracking-tight text-text-primary">
              {portfolio.personal.shortName}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-text-primary transition-colors hover:border-accent/60 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav
            aria-label="Mobile sections"
            className="flex flex-col gap-2 px-5 py-8 sm:px-8"
          >
            {navItems.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center justify-between border-b border-border/60 py-3.5 font-display text-xl tracking-tight transition-colors ${
                    isActive
                      ? "text-accent"
                      : "text-text-primary hover:text-accent"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-text-secondary">
                    0{idx + 1}
                  </span>
                </a>
              );
            })}

            <div className="pt-6">
              <a
                href={resumeHref}
                download={hasResume ? "Theo-A-Resume.pdf" : undefined}
                onClick={onClose}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-accent/40 bg-surface px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-text-primary transition-colors hover:bg-accent hover:text-background"
              >
                <FileDown className="h-4 w-4" />
                {hasResume ? "Download Resume" : "Request Resume"}
              </a>
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
