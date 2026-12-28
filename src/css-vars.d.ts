import "react";

declare module "react" {
  /** Lets components pass values to the stylesheet through custom properties. */
  interface CSSProperties {
    [name: `--${string}`]: string | number | undefined;
  }
}
