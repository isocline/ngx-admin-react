import type { ReactNode } from 'react';
import type { ThemeName } from '../../theme';

export function AngularEl({
  tag,
  scope = true,
  className = '',
  children,
  ...rest
}: {
  tag: string;
  scope?: boolean;
  className?: string;
  children?: ReactNode;
  [key: string]: any;
}) {
  const Comp: any = tag;
  const cls = `${scope ? `ngx-scope-${tag}` : ''} ${className}`.trim();
  return (
    <Comp className={cls} {...rest}>
      {children}
    </Comp>
  );
}

export function MapSurface({
  tag,
  height,
  className = '',
  children,
  ...rest
}: {
  tag: string;
  height: string;
  className?: string;
  children?: ReactNode;
  [key: string]: any;
}) {
  return (
    <AngularEl
      tag={tag}
      className={className}
      style={{ width: '100%', height, display: 'block', position: 'relative', overflow: 'hidden' }}
      {...rest}
    >
      {children}
    </AngularEl>
  );
}

const PALETTES: Record<ThemeName, Record<string, string>> = {
  default: {
    primary: '#3366ff',
    success: '#00d68f',
    info: '#0095ff',
    warning: '#ffaa00',
    danger: '#ff3d71',
  },
  dark: {
    primary: '#3366ff',
    success: '#00d68f',
    info: '#0095ff',
    warning: '#ffaa00',
    danger: '#ff3d71',
  },
  cosmic: {
    primary: '#a16eff',
    success: '#00d68f',
    info: '#0095ff',
    warning: '#ffaa00',
    danger: '#ff3d71',
  },
  corporate: {
    primary: '#73a1ff',
    success: '#5dcfe3',
    info: '#ba7fec',
    warning: '#ffa36b',
    danger: '#ff6b83',
  },
};

export function getMapVariables(theme: ThemeName, themeOptions: any): any {
  return {
    ...PALETTES[theme],
    ...(themeOptions?.variables ?? {}),
  };
}
