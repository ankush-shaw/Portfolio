"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SplitPillButtonProps {
  href?: string;
  onClick?: () => void;
  label: string;
  variant?: "dark" | "accent" | "light" | "white-orange";
  size?: "sm" | "md";
  external?: boolean;
  className?: string;
}

/**
 * Twin-pill CTA with vertical slot-machine text roll + arrow rotation
 * merging portfon.framer.website + guiferreira.com
 */
export function SplitPillButton({
  href,
  onClick,
  label,
  variant = "dark",
  size = "md",
  external = false,
  className,
}: SplitPillButtonProps) {
  const pillStyle = {
    dark: "bg-ink text-paper group-hover:bg-acc group-hover:text-acc-fg",
    accent: "bg-acc text-acc-fg group-hover:bg-ink group-hover:text-paper",
    light: "bg-paper text-ink group-hover:bg-acc group-hover:text-acc-fg",
    "white-orange": "bg-ink text-paper group-hover:bg-acc-cream group-hover:text-ink",
  }[variant];

  const circleStyle = {
    dark: "bg-ink text-paper group-hover:bg-acc group-hover:text-acc-fg",
    accent: "bg-acc text-acc-fg group-hover:bg-ink group-hover:text-paper",
    light: "bg-paper text-ink group-hover:bg-acc group-hover:text-acc-fg",
    "white-orange": "bg-ink text-paper group-hover:bg-acc-cream group-hover:text-ink",
  }[variant];

  const pad = size === "sm" ? "px-4 py-2 text-[11px]" : "px-5 py-2.5 text-xs";
  const circleSize = size === "sm" ? "h-8 w-8" : "h-10 w-10";

  const content = (
    <span className={cn("group inline-flex items-center gap-1 cursor-pointer select-none", className)}>
      <span
        className={cn(
          "rounded-full font-semibold tracking-tight transition-colors duration-300",
          pad,
          pillStyle
        )}
      >
        <span className="relative inline-block overflow-hidden leading-[1.2]">
          <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
            {label}
          </span>
          <span
            aria-hidden="true"
            className="absolute left-0 top-full block w-full transition-transform duration-300 ease-out group-hover:-translate-y-full"
          >
            {label}
          </span>
        </span>
      </span>
      <span
        className={cn(
          "flex items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-0.5 group-hover:-rotate-12",
          circleSize,
          circleStyle
        )}
      >
        <ArrowRight className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} />
      </span>
    </span>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noreferrer" className="inline-flex">
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className="inline-flex">
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className="inline-flex">
      {content}
    </button>
  );
}
