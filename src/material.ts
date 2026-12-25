import '@material/web/button/filled-button.js';
import '@material/web/button/outlined-button.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/iconbutton/filled-tonal-icon-button.js';
import '@material/web/icon/icon.js';
import '@material/web/progress/linear-progress.js';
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

declare global {
  namespace React {
    namespace JSX {
      interface IntrinsicElements {
        'md-filled-button': MdElementProps;
        'md-outlined-button': MdElementProps;
        'md-filled-tonal-button': MdElementProps;
        'md-filled-tonal-icon-button': MdElementProps;
        'md-icon': MdElementProps & { slot?: string };
        'md-linear-progress': MdElementProps;
      }
    }
  }
}
