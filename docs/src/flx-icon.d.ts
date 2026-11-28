// <flx-icon> from @fluixi-icons/elements, as JSX sees it: properties mirror its attributes.
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'flx-icon': { name?: string; size?: string | number; label?: string; class?: string };
    }
  }
}
export {};
