export default function BrandLockup({ size = "sm", className = "" }) {
  const isLarge = size === "lg";

  return (
    <div className={`flex flex-col ${isLarge ? "gap-1" : "gap-0.5"} ${className}`}>
      <div className="flex items-baseline gap-2">
        <span
          className={`font-display font-medium text-text-heading tracking-tight ${
            isLarge ? "text-3xl md:text-4xl" : "text-lg"
          }`}
        >
          Nexora Labs
        </span>
        <span className="text-accent-blueline/40 font-light select-none">—</span>
      </div>
      <span
        className={`font-mono uppercase tracking-widest text-text-muted ${
          isLarge ? "text-xs pl-0.5" : "text-[0.6rem] pl-0.5"
        }`}
      >
        by Shivansh
      </span>
    </div>
  );
}
