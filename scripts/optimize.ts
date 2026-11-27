import {optimize} from "svgo";
import {createHash} from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {createRequire} from "node:module";

// SVGO is most of the per-icon work and its output only depends on the input, the set,
// this file and the SVGO version: results are kept in .cache/svgo/{set}.json between
// runs. A changed config or SVGO release changes every key, so stale entries are
// never read, and entries no run asked for are dropped when the cache is saved.
const CACHE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", ".cache", "svgo");
const CONFIG_KEY = createHash("sha256")
    .update(fs.readFileSync(fileURLToPath(import.meta.url)))
    .update(createRequire(import.meta.url)("svgo/package.json").version)
    .digest("hex");
const caches = new Map<string, {read: Map<string, string>, used: Map<string, string>}>();

function cacheFor(setName: string) {
    let cache = caches.get(setName);
    if (!cache) {
        let read = new Map<string, string>();
        try {
            read = new Map(Object.entries(JSON.parse(fs.readFileSync(path.join(CACHE_DIR, `${setName}.json`), "utf8"))));
        } catch {}
        cache = {read, used: new Map()};
        caches.set(setName, cache);
    }
    return cache;
}

/** Writes the results this run used, one file per set. */
export function saveSvgoCache() {
    fs.mkdirSync(CACHE_DIR, {recursive: true});
    for (const [setName, {used}] of caches) {
        fs.writeFileSync(path.join(CACHE_DIR, `${setName}.json`), JSON.stringify(Object.fromEntries(used)));
    }
}

export function optimizeSVG(svg: string, setName: string) {
    const key = createHash("sha256").update(CONFIG_KEY).update("\0").update(setName).update("\0").update(svg).digest("base64url");
    const cache = cacheFor(setName);
    const hit = cache.used.get(key) ?? cache.read.get(key);
    if (hit !== undefined) {
        cache.used.set(key, hit);
        return hit;
    }
    const data = optimizeUncached(svg, setName);
    cache.used.set(key, data);
    return data;
}

// Flags are drawn in their own colours: they keep fills and strokes.
const KEEPS_COLOURS = new Set(["flags"]);
// These sets leave the root fill unset, which draws black: follow the text colour.
const FILL_CURRENT_COLOUR = new Set(["simple-icons", "material-symbols", "material-design", "octicons"]);
// Iconoir strokes each path and not the root; the child strokes are removed below, so the
// root takes the stroke or the icon draws nothing.
const HOIST_STROKE = new Set(["iconoir"]);

const hasChildStroke = (node: any): boolean =>
    (node.children ?? []).some((child: any) => (child.attributes?.stroke && child.attributes.stroke !== "none") || hasChildStroke(child));

function optimizeUncached(svg: string, setName: string) {
    const keepsColours = KEEPS_COLOURS.has(setName);
    const result = optimize(svg, {
        multipass: true,
        plugins: [
            {
                name: "preset-default",
                params: {
                    overrides: {
                        removeViewBox: false,
                        convertColors: {
                            currentColor: false,
                        },
                    },
                },
            },
            {
                name: 'removeAllComments',
                fn(root, e, info){
                    return {
                        comment: {
                            enter(node, parentNode){
                                node.value = '';
                                return;
                            }
                        }
                    }
                }
            },
            {
                name: "convertStyleToAttrs",
            },
            {
                name: "removeDimensions",
            },
            {
                name: "hoistStroke",
                fn: () => ({
                    element: {
                        enter: (node: any, parent: any) => {
                            if (HOIST_STROKE.has(setName) && node.name === "svg" && parent.type === "root" && !node.attributes.stroke && hasChildStroke(node)) {
                                node.attributes.stroke = "currentColor";
                            }
                        },
                    },
                }),
            },
            ...(keepsColours ? [] : [{
                name: "removeAttributesBySelector" as const,
                params: {
                    selector: "*:not(svg)",
                    attributes: ["stroke"],
                },
            }]),
            {
                name: "removeAttrs",
                params: { attrs: "data.*" },
            },
            "removeMetadata",
            "removeEditorsNSData",
            "removeComments",
            "removeTitle",
            "removeDesc",
            "removeDimensions",
            "removeXMLNS",
            "removeXMLProcInst",
            "removeDoctype",
            "cleanupAttrs",
            "removeUselessStrokeAndFill",
            "removeUnusedNS",
            "removeNonInheritableGroupAttrs",
            "removeEmptyAttrs",
            "convertShapeToPath",
            "convertPathData",
            "mergePaths",
            "collapseGroups",
            "removeEmptyContainers",
            "convertStyleToAttrs",
            "cleanupNumericValues",
            "removeRasterImages",
            ...(keepsColours ? [] : [            {
                name: "replaceColors",
                fn: () => {
                    // Regex to match hex, rgb, hsl, and named colors
                    const colorRegex = /^(#([0-9a-f]{3}|[0-9a-f]{6})|rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)|rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[\d.]+\s*\)|hsl\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*\)|hsla\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*,\s*[\d.]+\s*\)|black|white|red|green|blue|yellow|orange|purple|pink|brown|gray|grey)$/i;
                    const white_black = /white|black/i;

                    return {
                        element: {
                            enter: (node) => {
                                if (node.attributes) {
                                    if(node.attributes.fill === "white"){
                                        node.attributes.fill = "transparent";
                                    }else{
                                        if (node.attributes.fill && colorRegex.test(node.attributes.fill)) {
                                            node.attributes.fill = "currentColor";
                                        }
                                        if (node.attributes.stroke && colorRegex.test(node.attributes.stroke)) {
                                            node.attributes.stroke = "currentColor";
                                        }
                                    }
                                }
                            }
                        }
                    };
                }
            }
            ]),
            {
                name: "fillCurrentColor",
                fn: () => ({
                    element: {
                        enter: (node: any, parent: any) => {
                            if (FILL_CURRENT_COLOUR.has(setName) && node.name === "svg" && parent.type === "root" && !node.attributes.fill) {
                                node.attributes.fill = "currentColor";
                            }
                        },
                    },
                }),
            },
        ]
    });
    return result.data;
}