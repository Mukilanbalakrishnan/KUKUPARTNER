import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" style={{ marginBottom: '1.25rem' }}>
      <ol
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '0.4rem',
          listStyle: 'none',
          padding: 0,
          margin: 0,
          fontSize: '0.85rem',
          color: 'var(--color-muted)',
        }}
      >
        {items.map((item, index) => (
          <li
            key={item.label}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
          >
            {index > 0 ? <ChevronRight size={14} aria-hidden="true" /> : null}
            {item.to ? (
              <Link
                to={item.to}
                style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" style={{ color: 'var(--color-text)', fontWeight: 600 }}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
