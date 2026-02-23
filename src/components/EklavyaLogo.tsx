const EklavyaLogo = ({ variant = "full", className = "" }: { variant?: "full" | "icon"; className?: string }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Two connected nodes with a bridge/spark */}
        <circle cx="10" cy="18" r="5" className="fill-primary" opacity="0.9" />
        <circle cx="26" cy="18" r="5" className="fill-accent" opacity="0.9" />
        <path
          d="M14 16C17 12 19 12 22 16"
          className="stroke-primary"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M14 20C17 24 19 24 22 20"
          className="stroke-accent"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Spark/lightbulb center */}
        <circle cx="18" cy="18" r="2" className="fill-primary" />
        <line x1="18" y1="12" x2="18" y2="14" className="stroke-accent" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="18" y1="22" x2="18" y2="24" className="stroke-primary" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      {variant === "full" && (
        <span className="text-xl font-bold font-poppins tracking-tight text-foreground">
          Eklavya
        </span>
      )}
    </div>
  );
};

export default EklavyaLogo;
