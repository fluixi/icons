/** @typedef {{ readonly tag: string, readonly svg: string }} IconDefinition */

const registry = new Map();
const BaseElement = typeof HTMLElement === "undefined" ? class {} : HTMLElement;

const escapeAttribute = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/**
 * The icon's SVG sized and labelled. Without a label the SVG is decorative and hidden
 * from assistive technology.
 */
function svgMarkup(svg, size = "1em", label) {
  const sized = escapeAttribute(typeof size === "number" ? `${size}px` : size);
  const a11y = label
    ? ` role="img" aria-label="${escapeAttribute(label)}"`
    : ` aria-hidden="true" focusable="false"`;
  return svg
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<svg\b([^>]*)>/, (_, attrs) => {
      const rest = attrs.replace(/\s(width|height)="[^"]*"/g, "");
      return `<svg${rest} width="${sized}" height="${sized}"${a11y}>`;
    })
    .trim();
}

class IconElement extends BaseElement {
  static observedAttributes = ["size", "label"];

  // Each option is a property mirroring its attribute: frameworks that set properties on custom
  // elements (Fluixi JSX, Lit) reach the attribute the element reads.
  get size() {
    return this.getAttribute("size");
  }
  set size(value) {
    this._reflect("size", value);
  }
  get label() {
    return this.getAttribute("label");
  }
  set label(value) {
    this._reflect("label", value);
  }

  _reflect(name, value) {
    if (value == null || value === false) this.removeAttribute(name);
    else this.setAttribute(name, String(value));
  }

  connectedCallback() {
    // A property set before the element was defined is an own property hiding the accessor:
    // apply it through the accessor, so it reaches the attribute.
    for (const key of ["name", "size", "label"]) {
      if (Object.prototype.hasOwnProperty.call(this, key)) {
        const value = this[key];
        delete this[key];
        this[key] = value;
      }
    }
    // Markup from renderIcon is already drawn: keep it until an attribute changes.
    if (this.firstElementChild instanceof SVGElement && this._key === undefined) {
      this._key = this._renderKey();
      return;
    }
    this._render();
  }

  attributeChangedCallback() {
    // Upgrades report existing attributes before connectedCallback: render only after it.
    if (this._key !== undefined) this._render();
  }

  get iconSvg() {
    return undefined;
  }

  _renderKey() {
    return `${this.iconSvg ? "" : "?"}|${this.getAttribute("size")}|${this.getAttribute("label")}`;
  }

  _render() {
    const key = this._renderKey();
    if (key === this._key) return;
    this._key = key;
    const svg = this.iconSvg;
    // The SVG comes from the package's own data and the attributes are escaped.
    this.innerHTML = svg
      ? svgMarkup(svg, this.getAttribute("size") ?? undefined, this.getAttribute("label") ?? undefined)
      : "";
  }
}

class FlxIconElement extends IconElement {
  static observedAttributes = ["name", "size", "label"];

  get name() {
    return this.getAttribute("name");
  }
  set name(value) {
    this._reflect("name", value);
  }

  get iconSvg() {
    return registry.get(this.getAttribute("name") ?? "");
  }

  _renderKey() {
    return `${this.getAttribute("name")}|${super._renderKey()}`;
  }
}

const canDefine = () => typeof customElements !== "undefined";

function defineFlxIcon() {
  if (canDefine() && !customElements.get("flx-icon")) customElements.define("flx-icon", FlxIconElement);
}

/**
 * Make icons available to `<flx-icon name="...">` without defining their own tags.
 * @param {...IconDefinition} icons
 */
export function register(...icons) {
  for (const icon of icons) registry.set(icon.tag, icon.svg);
  defineFlxIcon();
  if (typeof document === "undefined") return;
  // One pass over the page however many icons arrive: <flx-icon> elements waiting
  // for one of them draw it now.
  const added = new Set(icons.map((icon) => icon.tag));
  for (const el of document.querySelectorAll("flx-icon[name]")) {
    if (added.has(el.getAttribute("name"))) el._render?.();
  }
}

/**
 * Define each icon's own element, `<lu-activity>` for example, and register it for
 * `<flx-icon>`. Defining an icon twice is a no-op.
 * @param {...IconDefinition} icons
 */
export function defineIcons(...icons) {
  register(...icons);
  if (!canDefine()) return;
  for (const icon of icons) {
    if (customElements.get(icon.tag)) continue;
    customElements.define(
      icon.tag,
      class extends IconElement {
        get iconSvg() {
          return icon.svg;
        }
      },
    );
  }
}

/**
 * The icon as HTML, for server rendering: the element keeps this SVG when it is
 * defined in the browser, so the icon shows before any script runs.
 * @param {IconDefinition} icon
 * @param {{ size?: string | number, label?: string, as?: "tag" | "flx-icon" }} [options]
 */
export function renderIcon(icon, options = {}) {
  const { size, label, as = "tag" } = options;
  const attrs =
    (size !== undefined ? ` size="${escapeAttribute(size)}"` : "") +
    (label !== undefined ? ` label="${escapeAttribute(label)}"` : "");
  const inner = svgMarkup(icon.svg, size, label);
  return as === "flx-icon"
    ? `<flx-icon name="${escapeAttribute(icon.tag)}"${attrs}>${inner}</flx-icon>`
    : `<${icon.tag}${attrs}>${inner}</${icon.tag}>`;
}
