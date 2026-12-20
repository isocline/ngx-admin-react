import type { ReactNode } from 'react';

declare module 'react' {
  // Nebular uses directive-like attributes on native inputs/buttons/textareas.
  // Allow them globally in JSX so ports can stay close to the Angular templates.
  interface HTMLAttributes<T> {
    nbinput?: any;
    nbbutton?: any;
    nbButton?: any;
    fullwidth?: any;
    fullWidth?: any;
    fieldsize?: any;
    fieldSize?: any;
    status?: any;
    shape?: any;
    outline?: any;
    ghost?: any;
    hero?: any;
    size?: any;
    accent?: any;
    nbTooltip?: any;
  }

  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

export {};
