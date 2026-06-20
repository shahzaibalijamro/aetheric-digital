import Link from "next/link";
import { ButtonHTMLAttributes } from "react";

type ButtonProps = {
  variant?: "primary" | "ghost";
  size?: "sm" | "md";
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = "primary",
  size = "md",
  children,
  onClick,
  href,
  className = "",
  ...props
}: ButtonProps) {
  const baseClasses = "inline-flex items-center justify-center font-[family-name:var(--font-inter)] font-semibold rounded-[8px] transition-all duration-300 cursor-pointer";

  const sizeClasses =
    size === "sm"
      ? "px-[16px] py-[8px] text-[14px]"
      : "px-[24px] py-[12px] text-[16px]";

  const variantClasses =
    variant === "primary"
      ? "bg-gradient-to-r from-[#2e5bff] to-[#571bc1] text-white hover:opacity-90"
      : "bg-transparent border border-[var(--outline)] text-[var(--on-surface)] hover:border-[var(--secondary)] hover:shadow-[0_0_20px_rgba(208,188,255,0.15)]";

  const combinedClasses = `${baseClasses} ${sizeClasses} ${variantClasses} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
