export function Pulse() {
  return (
    <span className="relative flex h-[12px] w-[12px]">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gradient-to-r from-[#2e5bff] to-[#571bc1] opacity-75"></span>
      <span className="relative inline-flex rounded-full h-[12px] w-[12px] bg-gradient-to-r from-[#2e5bff] to-[#571bc1]"></span>
    </span>
  );
}
