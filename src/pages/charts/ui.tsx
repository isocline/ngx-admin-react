import type { ReactNode } from 'react';

/**
 * Renders an arbitrary custom element (matching the Angular component selectors)
 * with its extracted Angular scope class so scoped CSS in components.css applies.
 */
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
