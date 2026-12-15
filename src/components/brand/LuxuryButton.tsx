import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'btn-gold-metallic font-semibold active:translate-y-[1px]',
  secondary:
    'bg-transparent text-[#FAF6EE] font-medium border border-[#D4AA56]/65 hover:border-[#E8C97E] hover:bg-[#D4AA56]/10',
  ghost:
    'bg-transparent text-[#D0C8BC] font-medium hover:text-[#E8C97E] border border-transparent',
};

const sizeStyles: Record<ButtonSize, string> = {
  md: 'px-5 py-2.5 text-[11px] tracking-[0.13em]',
  lg: 'px-6 py-3 text-[11px] tracking-[0.14em]',
};

export function LuxuryButton(props: ButtonProps | AnchorProps) {
  const { variant = 'primary', size = 'md', children, className = '' } = props;

  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-[2px] uppercase transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if ('href' in props && props.href !== undefined) {
    const { variant: _v, size: _s, className: _c, children: _ch, ...anchorProps } = props;
    return (
      <a className={baseClasses} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, type = 'button', ...buttonProps } =
    props;
  return (
    <button type={type} className={baseClasses} {...buttonProps}>
      {children}
    </button>
  );
}
