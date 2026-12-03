import React from 'react';
import { PageRoute } from '../types';
import { getRoutePath } from '../data/seoMetadata';

interface AppLinkProps {
  page: PageRoute;
  slug?: string;
  onNavigate: (page: PageRoute, slug?: string) => void;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
  onAfterClick?: () => void;
}

export const AppLink: React.FC<AppLinkProps> = ({
  page,
  slug,
  onNavigate,
  className = '',
  children,
  ariaLabel,
  onAfterClick,
}) => {
  const href = getRoutePath(page, slug);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onAfterClick) {
      onAfterClick();
    }
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    e.preventDefault();
    onNavigate(page, slug);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
};
