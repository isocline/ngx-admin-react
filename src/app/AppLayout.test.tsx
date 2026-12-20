import { describe, expect, it, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { AppLayout } from './components/AppLayout';
import { ThemeProvider } from './ThemeContext';
import { LayoutProvider } from './LayoutContext';

afterEach(() => {
  cleanup();
  document.body.className = '';
});

function renderShell(initialPath = '/pages/dashboard') {
  const router = createMemoryRouter(
    [
      {
        path: '/pages',
        element: <AppLayout />,
        children: [{ path: 'dashboard', element: <div>Dashboard Content</div> }],
      },
    ],
    { initialEntries: [initialPath] },
  );
  return render(
    <ThemeProvider>
      <LayoutProvider>
        <RouterProvider router={router} />
      </LayoutProvider>
    </ThemeProvider>,
  );
}

describe('AppLayout shell', () => {
  it('renders header, sidebar menu, outlet content and footer', () => {
    const { container } = renderShell();
    expect(screen.getByText('Dashboard Content')).toBeInTheDocument();
    expect(screen.getByText('IoT Dashboard')).toBeInTheDocument();
    expect(container.textContent).toContain('Created with ♥ by Akveo 2019');
    expect(document.body.classList.contains('nb-theme-default')).toBe(true);
  });

  it('toggles the sidebar between expanded and compacted', () => {
    const { container } = renderShell();
    const sidebar = container.querySelector('nb-sidebar') as HTMLElement;
    expect(sidebar.className).toContain('expanded');
    const toggle = container.querySelector('.sidebar-toggle') as HTMLElement;
    fireEvent.click(toggle);
    expect(sidebar.className).toContain('compacted');
    fireEvent.click(toggle);
    expect(sidebar.className).toContain('expanded');
  });

  it('changes the theme body class and switches to dark theme', () => {
    const { container } = renderShell();
    const selectButton = container.querySelector('nb-select button') as HTMLElement;
    fireEvent.click(selectButton);
    const darkOption = Array.from(container.ownerDocument.querySelectorAll('nb-option')).find((el) =>
      el.textContent?.includes('Dark'),
    ) as HTMLElement;
    fireEvent.click(darkOption);
    expect(document.body.classList.contains('nb-theme-dark')).toBe(true);
    expect(document.body.classList.contains('nb-theme-default')).toBe(false);
  });
});
