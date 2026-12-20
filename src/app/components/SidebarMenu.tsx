import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { MENU_ITEMS, type MenuItem } from '../menu';
import { NbIcon, NbMenu } from '../../lib/nb';

function isActive(item: MenuItem, pathname: string): boolean {
  if (!item.link) return false;
  if (pathname === item.link) return true;
  if (item.link === '/pages/layout/tabs' && pathname.startsWith('/pages/layout/tabs/')) return true;
  return false;
}

function hasActiveChild(item: MenuItem, pathname: string): boolean {
  if (!item.children) return false;
  return item.children.some((child) => isActive(child, pathname) || hasActiveChild(child, pathname));
}

export function SidebarMenu() {
  const location = useLocation();
  const pathname = location.pathname;
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Angular's menu expands the parent of the active route automatically.
    setExpanded((prev) => {
      const next = { ...prev };
      const visit = (items: MenuItem[], parents: string[]) => {
        items.forEach((item) => {
          if (item.children) {
            if (hasActiveChild(item, pathname)) {
              parents.forEach((p) => (next[p] = true));
              next[item.title] = true;
            }
            visit(item.children, [...parents, item.title]);
          }
        });
      };
      visit(MENU_ITEMS, []);
      return next;
    });
  }, [pathname]);

  const toggle = (title: string) => {
    setExpanded((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const renderItem = (item: MenuItem) => {
    if (item.group) {
      return (
        <li key={item.title} className="menu-item menu-group">
          <span>{item.title}</span>
        </li>
      );
    }

    if (item.children) {
      const isOpen = !!expanded[item.title];
      const active = isActive(item, pathname) || hasActiveChild(item, pathname);
      return (
        <li key={item.title} className="menu-item">
          <a
            href="#"
            title={item.title}
            aria-expanded={isOpen}
            className={active ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault();
              toggle(item.title);
            }}
          >
            {item.icon && <NbIcon icon={item.icon} className="menu-icon" />}
            <span className="menu-title">{item.title}</span>
            <NbIcon
              icon={isOpen ? 'chevron-up-outline' : 'chevron-down-outline'}
              pack="nebular-essentials"
              className="expand-state"
            />
          </a>
          <ul className={`menu-items ${isOpen ? 'expanded' : 'collapsed'}`} style={{ display: isOpen ? 'block' : 'none' }}>
            {item.children.map((child) => renderItem(child))}
          </ul>
        </li>
      );
    }

    const active = isActive(item, pathname);
    return (
      <li key={item.title} className="menu-item">
        <Link to={item.link ?? '#'} title={item.title} className={active ? 'active' : ''}>
          {item.icon && <NbIcon icon={item.icon} className="menu-icon" />}
          <span className="menu-title">{item.title}</span>
        </Link>
      </li>
    );
  };

  return (
    <NbMenu>
      <ul className="menu-items">{MENU_ITEMS.map((item) => renderItem(item))}</ul>
    </NbMenu>
  );
}
