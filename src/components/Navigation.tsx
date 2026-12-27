import { NavLink } from 'react-router-dom';
import { ArrowRightIcon } from './Icons';

export interface NavItem {
  to: string;
  label: string;
  end?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'TOP', end: true },
  { to: '/info', label: 'INFO' },
  { to: '/discography', label: 'DISCOGRAPHY' },
  { to: '/event', label: 'EVENT' },
  { to: '/member', label: 'MEMBER' },
  { to: '/blog', label: 'BLOG' },
  { to: '/goods', label: 'GOODS' },
  { to: '/contact', label: 'CONTACT' },
];

interface NavigationProps {
  variant?: 'desktop' | 'mobile';
  isOpen?: boolean;
  onNavigate?: () => void;
}

export function Navigation({
  variant = 'desktop',
  isOpen = false,
  onNavigate,
}: NavigationProps) {
  if (variant === 'mobile') {
    return (
      <nav aria-label="スマートフォン用ナビゲーション">
        <ul className="mobile-menu__list">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                tabIndex={isOpen ? 0 : -1}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `mobile-menu__link ${isActive ? 'is-active' : ''}`.trim()
                }
              >
                <span>{item.label}</span>
                <ArrowRightIcon size={15} />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  return (
    <nav className="site-nav" aria-label="メインナビゲーション">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            `site-nav__link ${isActive ? 'is-active' : ''}`.trim()
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
