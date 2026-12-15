interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const alignClasses = align === 'center' ? 'mx-auto text-center items-center' : 'items-start';

  return (
    <div className={`flex flex-col max-w-2xl ${alignClasses} ${className}`}>
      <span className="text-[11px] font-medium tracking-[0.24em] text-[#D4AA56] uppercase">
        {eyebrow}
      </span>
      <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#FFFFFF] leading-[1.15]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-[#D0C8BC]">{description}</p>
      ) : null}
    </div>
  );
}
