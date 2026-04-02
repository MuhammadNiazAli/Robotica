/// <reference types="react" />

declare namespace JSX {
  interface IntrinsicElements {
    "spline-viewer": React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        url?: string;
        "loading-anim-type"?: string;
      },
      HTMLElement
    >;
  }
}
