import type {ReactNode} from 'react';
import {Link} from '@/i18n/navigation';

type Variant = 'primary' | 'secondary' | 'ghost';

type Props = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

const base =
  'inline-flex items-center gap-2 rounded-md px-6 py-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2';

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-navy text-brand-cream hover:bg-brand-navy/90',
  secondary:
    'border border-brand-navy text-brand-navy hover:bg-brand-navy/5',
  ghost:
    'text-brand-teal hover:underline underline-offset-4 px-0 py-0',
};

export default function Button({href, variant = 'primary', children, className = ''}: Props) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`.trim()}
    >
      {children}
    </Link>
  );
}
