type P = (() => Promise<{ default: string; }>) | ({[k: string]: (() => Promise<{ default: string; }>)});
type K = {"filled":{[k: string]:string | any},"outlined":{[k: string]:string | any},"round":{[k: string]:string | any},"sharp":{[k: string]:string | any},"two-tone":{[k: string]:string | any}};
declare global {
interface Window {
    FLUIXI_ICONS?: Record<"bootstrap" | "flags" | "font-awesome" | "heroicons" | "iconoir" | "lucide" | "material-design" | "material-symbols" | "octicons" | "phosphor" | "radix" | "remix" | "simple-icons" | "tabler", K>;
}
}
export {}
