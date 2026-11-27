type P = (() => Promise<{ default: string; }>) | ({[k: string]: (() => Promise<{ default: string; }>)});
type K = {"16":{"solid":{[k: string]:string | any}},"20":{"solid":{[k: string]:string | any}},"24":{"outline":{[k: string]:string | any},"solid":{[k: string]:string | any}}};
declare global {
interface Window {
    FLUIXI_ICONS?: Record<"bootstrap" | "flags" | "font-awesome" | "heroicons" | "iconoir" | "lucide" | "material-design" | "material-symbols" | "octicons" | "phosphor" | "radix" | "remix" | "simple-icons" | "tabler", K>;
}
}
export {}
