import { describe, it, expect, beforeEach } from "vitest";
import { defineIcons, register, renderIcon } from "../src/index.js";

const svg = '<svg viewBox="0 0 24 24" width="24" height="24"><!-- License --><path d="M0 0h24v24H0z"/></svg>';
let n = 0;
// Custom element tags can be defined once per document: each test gets fresh ones.
const icon = () => ({ tag: `ts-icon-${++n}`, svg });

beforeEach(() => {
  document.body.innerHTML = "";
});

describe("defineIcons", () => {
  it("renders the icon in its own tag, decorative and 1em by default", () => {
    const i = icon();
    defineIcons(i);
    document.body.innerHTML = `<${i.tag}></${i.tag}>`;
    const el = document.body.firstElementChild.querySelector("svg");
    expect(el.getAttribute("width")).toBe("1em");
    expect(el.getAttribute("height")).toBe("1em");
    expect(el.getAttribute("aria-hidden")).toBe("true");
    expect(document.body.innerHTML).not.toContain("License");
  });

  it("applies size and label, and re-renders when they change", () => {
    const i = icon();
    defineIcons(i);
    const host = document.createElement(i.tag);
    host.setAttribute("size", "20");
    document.body.append(host);
    expect(host.querySelector("svg").getAttribute("width")).toBe("20");
    host.setAttribute("label", "Home");
    const el = host.querySelector("svg");
    expect(el.getAttribute("role")).toBe("img");
    expect(el.getAttribute("aria-label")).toBe("Home");
    expect(el.hasAttribute("aria-hidden")).toBe(false);
  });

  it("escapes attribute values", () => {
    const i = icon();
    defineIcons(i);
    const host = document.createElement(i.tag);
    host.setAttribute("label", '"><img src=x onerror=alert(1)>');
    document.body.append(host);
    expect(host.querySelector("img")).toBeNull();
    expect(host.querySelector("svg").getAttribute("aria-label")).toBe('"><img src=x onerror=alert(1)>');
  });

  it("can be called twice for the same icon", () => {
    const i = icon();
    defineIcons(i);
    expect(() => defineIcons(i)).not.toThrow();
  });
});

describe("<flx-icon>", () => {
  it("renders a registered icon by name", () => {
    const i = icon();
    register(i);
    document.body.innerHTML = `<flx-icon name="${i.tag}" size="2rem"></flx-icon>`;
    expect(document.querySelector("flx-icon svg").getAttribute("width")).toBe("2rem");
  });

  it("renders nothing for an unknown name, then the icon once it is registered", () => {
    const i = icon();
    register(icon());
    document.body.innerHTML = `<flx-icon name="${i.tag}"></flx-icon>`;
    expect(document.querySelector("flx-icon").innerHTML).toBe("");
    register(i);
    expect(document.querySelector("flx-icon svg")).not.toBeNull();
  });

  it("draws every waiting <flx-icon> from one register call", () => {
    const a = icon();
    const b = icon();
    document.body.innerHTML = `<flx-icon name="${a.tag}"></flx-icon><flx-icon name="${b.tag}"></flx-icon><flx-icon name="${a.tag}"></flx-icon>`;
    register(a, b);
    expect(document.querySelectorAll("flx-icon svg").length).toBe(3);
  });

  it("switches icon when the name changes", () => {
    const a = icon();
    const b = { tag: `ts-icon-${++n}`, svg: '<svg viewBox="0 0 16 16"><circle r="8"/></svg>' };
    register(a, b);
    document.body.innerHTML = `<flx-icon name="${a.tag}"></flx-icon>`;
    const host = document.querySelector("flx-icon");
    host.setAttribute("name", b.tag);
    expect(host.querySelector("circle")).not.toBeNull();
  });
});

describe("properties", () => {
  it("mirrors name, size and label to the attributes the element reads", () => {
    const a = icon();
    register(a);
    const host = document.createElement("flx-icon");
    host.name = a.tag;
    host.size = 32;
    host.label = "Home";
    document.body.append(host);
    expect(host.getAttribute("name")).toBe(a.tag);
    expect(host.querySelector("svg").getAttribute("width")).toBe("32");
    expect(host.querySelector("svg").getAttribute("aria-label")).toBe("Home");
    host.label = null;
    expect(host.hasAttribute("label")).toBe(false);
    expect(host.querySelector("svg").getAttribute("aria-hidden")).toBe("true");
  });
});

describe("defined after use", () => {
  it("applies properties set before the element was defined", () => {
    const i = icon();
    const host = document.createElement(i.tag);
    host.size = 40;
    host.label = "Late";
    document.body.append(host);
    defineIcons(i);
    expect(host.querySelector("svg").getAttribute("width")).toBe("40");
    expect(host.querySelector("svg").getAttribute("aria-label")).toBe("Late");
  });
});

describe("renderIcon", () => {
  it("returns markup the element keeps when it is defined", () => {
    const i = icon();
    const html = renderIcon(i, { size: 20, label: "Home" });
    expect(html).toMatch(new RegExp(`^<${i.tag} size="20" label="Home"><svg[^>]* width="20px" height="20px" role="img" aria-label="Home">`));
    document.body.innerHTML = html;
    const before = document.body.firstElementChild.firstElementChild;
    defineIcons(i);
    expect(document.body.firstElementChild.firstElementChild).toBe(before);
  });

  it("renders <flx-icon> markup", () => {
    const i = icon();
    expect(renderIcon(i, { as: "flx-icon" })).toMatch(new RegExp(`^<flx-icon name="${i.tag}"><svg`));
  });
});
