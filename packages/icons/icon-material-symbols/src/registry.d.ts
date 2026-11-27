type P = (() => Promise<{ default: string; }>) | ({[k: string]: (() => Promise<{ default: string; }>)});
type K = {"outlined":{[k: string]:string | any},"outlined-filled":{[k: string]:string | any},"rounded":{[k: string]:string | any},"rounded-filled":{[k: string]:string | any},"sharp":{[k: string]:string | any},"sharp-filled":{[k: string]:string | any}};
declare global {
interface Window {
    FLUIXI_ICONS?: Record<"bootstrap" | "flags" | "font-awesome" | "heroicons" | "iconoir" | "lucide" | "material-design" | "material-symbols" | "octicons" | "phosphor" | "radix" | "remix" | "simple-icons" | "tabler", K>;
}
}
export {}
