import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useTheme } from '../ThemeContext';
import { useLayout } from '../LayoutContext';
import { NbIcon, NbActions, NbAction, NbUser } from '../../lib/nb';
import { NbSelect } from '../../components/NbSelect';
import { THEME_OPTIONS, type ThemeName } from '../../theme';
import { users } from '../../data/users';

export function Header() {
  const { theme, changeTheme } = useTheme();
  const { toggleSidebar } = useLayout();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const user = users.nick;

  return (
    <ngx-header className="ngx-scope-ngx-header">
      <div className="header-container">
        <div className="logo-container">
          <a
            href="#"
            className="sidebar-toggle"
            onClick={(e) => {
              e.preventDefault();
              toggleSidebar();
            }}
          >
            <NbIcon icon="menu-2-outline" />
          </a>
          <a
            className="logo"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigate('/pages/dashboard');
            }}
          >
            ngx-<span>admin</span>
          </a>
        </div>
        <NbSelect
          selected={theme}
          options={THEME_OPTIONS.map((t) => ({ value: t.value, label: ` ${t.name}` }))}
          onChange={(value) => changeTheme(value as ThemeName)}
          status="primary"
          size="medium"
          appearance="outline"
          shape="rectangle"
        />
      </div>

      <div className="header-container">
        <NbActions className="size-small">
          <NbAction className="control-item">
            <button
              type="button"
              {...({ nbbutton: '', ghost: '' } as Record<string, unknown>)}
              className="appearance-ghost size-medium shape-rectangle icon-start icon-end status-basic nb-transition"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search"
            >
              <NbIcon icon="search-outline" />
            </button>
            {searchOpen && (
              <input
                autoFocus
                className="ngx-header-search"
                placeholder="Search..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onBlur={() => setSearchOpen(false)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    navigate(`/pages/ui-features/search-fields`);
                  }
                  if (e.key === 'Escape') setSearchOpen(false);
                }}
              />
            )}
          </NbAction>
          <NbAction icon="email-outline" className="control-item">
            <a href="#" className="icon-container" title="" onClick={(e) => e.preventDefault()}>
              <NbIcon icon="email-outline" />
            </a>
          </NbAction>
          <NbAction icon="bell-outline" className="control-item">
            <a href="#" className="icon-container" title="" onClick={(e) => e.preventDefault()}>
              <NbIcon icon="bell-outline" />
            </a>
          </NbAction>
          <NbAction className="user-action">
            <div className="ngx-user-menu-wrap">
              <NbUser className="size-medium shape-round context-menu-host" onClick={() => setUserMenuOpen((v) => !v)}>
                <div className="user-container">
                  <div className="user-picture image" style={{ backgroundImage: `url(${user.picture})` }} />
                  <div className="info-container">
                    <div className="user-name">{user.name}</div>
                  </div>
                </div>
              </NbUser>
              {userMenuOpen && (
                <div className="ngx-user-menu nb-context-menu">
                  <ul className="context-menu-list">
                    <li className="context-menu-item">
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          setUserMenuOpen(false);
                        }}
                      >
                        Profile
                      </a>
                    </li>
                    <li className="context-menu-item">
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          setUserMenuOpen(false);
                          navigate('/auth/logout');
                        }}
                      >
                        Log out
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </NbAction>
        </NbActions>
      </div>
    </ngx-header>
  );
}
