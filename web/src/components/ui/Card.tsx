import { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  hover?: boolean;
};

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`bg-[rgba(15,23,42,0.6)] backdrop-blur-[12px] border border-[var(--outline-variant)] rounded-[16px] ${
        hover
          ? "hover:border-[var(--primary-container)] transition-all duration-300"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
