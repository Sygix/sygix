import { Icon } from "@components/elements/icon/site-icon";
import { clsxm } from "@lib/clsxm";

export function RuleEnds({ edge }: { edge: "top" | "bottom" }) {
  return (
    <div
      className={clsxm(
        "pointer-events-none absolute inset-x-0 flex -translate-y-1/2 justify-between opacity-55",
        edge === "top" ? "top-0" : "top-full",
      )}
    >
      <Icon name="cross" className="size-2.25" />
      <Icon name="cross" className="size-2.25" />
    </div>
  );
}
