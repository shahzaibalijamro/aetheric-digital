type ChipProps = {
  children: React.ReactNode;
  className?: string;
};

export function Chip({ children, className = "" }: ChipProps) {
  return (
    <span
      className={`inline-flex items-center px-[12px] py-[4px] rounded-full bg-[rgba(46,91,255,0.1)] text-[var(--primary)] text-[14px] font-[family-name:var(--font-inter)] font-medium ${className}`}
    >
      {children}
    </span>
  );
}
