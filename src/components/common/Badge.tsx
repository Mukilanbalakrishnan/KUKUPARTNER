import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  tone?: 'sage' | 'forest' | 'cream' | 'outline';
  className?: string;
}

export function Badge({ children, tone = 'sage', className = '' }: BadgeProps) {
  const styles: Record<string, { bg: string; color: string; border: string }> = {
    sage: {
      bg: 'var(--color-sage)',
      color: 'var(--color-forest)',
      border: 'transparent',
    },
    forest: {
      bg: 'var(--color-forest)',
      color: 'var(--color-cream)',
      border: 'transparent',
    },
    cream: {
      bg: 'var(--color-cream)',
      color: 'var(--color-text)',
      border: 'var(--color-border)',
    },
    outline: {
      bg: 'transparent',
      color: 'var(--color-text)',
      border: 'var(--color-border-strong)',
    },
  };

  const s = styles[tone];

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem',
        padding: '0.3rem 0.75rem',
        borderRadius: 'var(--radius-pill)',
        fontSize: '0.75rem',
        fontWeight: 600,
        letterSpacing: '0.03em',
        backgroundColor: s.bg,
        color: s.color,
        border: `1px solid ${s.border}`,
      }}
    >
      {children}
    </span>
  );
}
