interface HairlineDividerProps {
  className?: string;
}

export function HairlineDivider({ className = '' }: HairlineDividerProps) {
  return <div aria-hidden="true" className={`hairline-gold w-full ${className}`} />;
}
