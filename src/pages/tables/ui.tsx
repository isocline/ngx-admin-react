import type { ReactNode } from 'react';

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
