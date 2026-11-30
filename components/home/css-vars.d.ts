import 'react';

// The Home design passes values to its CSS through custom properties (style={{ '--i': 2 }}).
declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
