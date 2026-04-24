interface SectionNumberProps {
  number: string;
  className?: string;
}

export function SectionNumber({ number, className = "" }: SectionNumberProps) {
  return (
    <span
      className={`font-mono text-sm text-muted tracking-widest-2 ${className}`}
      style={{ letterSpacing: "0.16em" }}
    >
      {number}
    </span>
  );
}
