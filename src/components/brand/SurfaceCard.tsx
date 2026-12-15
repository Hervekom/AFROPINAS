import type { ReactNode } from 'react';

type SurfaceTone = 'espresso' | 'obsidian' | 'bronze';

interface SurfaceCardProps {
  tone?: SurfaceTone;
  children: ReactNode;
  className?: string;
}

const toneClasses: Record<SurfaceTone, string> = {
  espresso: 'bg-[#0F0B08] border-[#D7B46A]/28',
  bronze: 'bg-[#15100B] border-[#D7B46A]/32',
  obsidian: 'bg-[#090706] border-[#D7B46A]/22',
};

export function SurfaceCard({ tone = 'espresso', children, className = '' }: SurfaceCardProps) {
  return (
    <div
      className={`rounded-[3px] border p-6 sm:p-7 transition-colors duration-150 ${toneClasses[tone]} ${className}`}
    >
      {children}
    </div>
  );
}
