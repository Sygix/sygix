import { clsxm } from "@lib/clsxm";

const masks = {
  anvil: "mask-[url(../images/anvil.svg)]",
  eye: "mask-[url(../images/eye.svg)]",
  cube: "mask-[url(../images/cube.svg)]",
  sun: "mask-[url(../images/sun.svg)]",
  tiles: "mask-[url(../images/tiles.svg)]",
  github: "mask-[url(../images/github.svg)]",
  cross: "mask-[url(../images/cross.svg)]",
};

export function Icon({ name, className }: { name: keyof typeof masks; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={clsxm(
        "bg-current mask-contain mask-center mask-no-repeat",
        masks[name],
        className,
      )}
    />
  );
}
