type P = (() => Promise<{ default: string; }>) | ({[k: string]: (() => Promise<{ default: string; }>)});
type K = {"brands":{[k: string]:string | any},"regular":{[k: string]:string | any},"solid":{[k: string]:string | any}};
declare global {
interface Window {
    FLUIXI_ICONS?: Record<"bootstrap" | "flags" | "font-awesome" | "heroicons" | "iconoir" | "lucide" | "material-design" | "material-symbols" | "octicons" | "phosphor" | "radix" | "remix" | "simple-icons" | "tabler", K>;
}
}
export {}
