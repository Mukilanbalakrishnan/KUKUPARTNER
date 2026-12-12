interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  return (
    <div
      className={className}
      style={{
        textAlign: align,
        marginInline: align === 'center' ? 'auto' : undefined,
        maxWidth: align === 'center' ? '48rem' : undefined,
      }}
    >
      {eyebrow ? (
        <span className="eyebrow" style={{ marginBottom: '0.85rem' }}>
          {eyebrow}
        </span>
      ) : null}
      <h2 className="heading-lg">{title}</h2>
      {subtitle ? (
        <p
          className="lead"
          style={{
            marginTop: '1rem',
            marginInline: align === 'center' ? 'auto' : undefined,
          }}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
