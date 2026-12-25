import type { DetailedHTMLProps, HTMLAttributes, MouseEventHandler } from 'react';

type MdElementProps<T extends HTMLElement = HTMLElement> = DetailedHTMLProps<
  HTMLAttributes<T>,
  T
> & {
  href?: string;
  target?: string;
  rel?: string;
  type?: string;
  value?: number;
  'aria-label'?: string;
  onClick?: MouseEventHandler<T>;
};

interface MdIntrinsicElements {
  'md-filled-button': MdElementProps;
  'md-outlined-button': MdElementProps;
  'md-filled-tonal-button': MdElementProps;
  'md-filled-tonal-icon-button': MdElementProps;
  'md-icon': MdElementProps & { slot?: string };
  'md-linear-progress': MdElementProps;
}

declare global {
  namespace React {
    namespace JSX {
      interface IntrinsicElements extends MdIntrinsicElements {}
    }
  }
}
