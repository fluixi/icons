/** One icon: its custom-element tag and its SVG markup. */
export interface IconDefinition {
  readonly tag: string;
  readonly svg: string;
}

export interface RenderIconOptions {
  /** Width and height; a number is in pixels. Default `1em`. */
  size?: string | number;
  /** Accessible name. Without one the icon is decorative and hidden from assistive technology. */
  label?: string;
  /** Render the icon's own tag (default) or `<flx-icon name="...">`. */
  as?: "tag" | "flx-icon";
}

/** Make icons available to `<flx-icon name="...">` without defining their own tags. */
export declare function register(...icons: IconDefinition[]): void;
/** Define each icon's own element and register it for `<flx-icon>`. */
export declare function defineIcons(...icons: IconDefinition[]): void;
/** The icon as HTML, for server rendering. */
export declare function renderIcon(icon: IconDefinition, options?: RenderIconOptions): string;
