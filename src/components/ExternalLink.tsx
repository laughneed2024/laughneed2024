import type { ReactNode } from 'react';
import { sanitizeExternalUrl } from '../utils/content';

interface ExternalLinkProps {
  href?: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

export function ExternalLink({
  href,
  className,
  children,
  ariaLabel,
}: ExternalLinkProps) {
  const safeHref = sanitizeExternalUrl(href);
  if (!safeHref) return null;

  return (
    <a
      href={safeHref}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
