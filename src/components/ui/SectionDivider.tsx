export function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative flex items-center justify-center py-2"
    >
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#f2efe9]/15 to-transparent" />
      <span className="absolute h-2 w-2 rotate-45 border border-[#d6c7b2]/70 bg-[#121210] shadow-[0_0_12px_rgba(214,199,178,0.3)]" />
    </div>
  );
}
