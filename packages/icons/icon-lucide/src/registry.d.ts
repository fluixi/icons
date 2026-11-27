type P = (() => Promise<{ default: string; }>) | ({[k: string]: (() => Promise<{ default: string; }>)});
type K = Record<string, string | P | {[k: string]: P | string}>;
declare global {
interface Window {
    FLUIXI_ICONS?: Record<"bootstrap" | "flags" | "font-awesome" | "heroicons" | "iconoir" | "lucide" | "material-design" | "material-symbols" | "octicons" | "phosphor" | "radix" | "remix" | "simple-icons" | "tabler", K | Record<string, K>>;
}
}
export {}
