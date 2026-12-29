import { clsxm } from "@lib/clsxm";
import { useWorldStore } from "@stores/world";

export function Backdrop() {
  const world = useWorldStore((state) => state.world);
  const light =
    world.name === "IA"
      ? "bg-[radial-gradient(ellipse_at_22%_55%,var(--color-white),transparent_55%),linear-gradient(120deg,transparent_35%,var(--color-primary)_360%)]"
      : "bg-radial-[ellipse_at_80%_60%] from-primary/8 to-transparent to-58%";

  const texture =
    world.name === "Web3"
      ? `text-primary/12 bg-size-[3.5rem_3.5rem]
         bg-[linear-gradient(to_right,currentColor_0.0625rem,transparent_0.0625rem),linear-gradient(to_bottom,currentColor_0.0625rem,transparent_0.0625rem)]
         mask-[radial-gradient(ellipse_at_85%_50%,black,transparent_75%)]`
      : `text-primary/15 bg-size-[0.4375rem_0.4375rem]
         bg-[radial-gradient(currentColor_0.0375rem,transparent_0.0625rem)]
         mask-[linear-gradient(120deg,black,transparent_20%_65%,black)]`;

  return (
    <div aria-hidden="true" className={clsxm("pointer-events-none absolute inset-0 -z-10", light)}>
      <div className={clsxm("size-full", texture)} />
    </div>
  );
}
