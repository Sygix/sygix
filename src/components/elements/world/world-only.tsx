import type { WorldId } from "@config/worlds";
import type { ReactNode } from "react";

const visibility: Record<WorldId, string> = {
  code: "hidden code:contents",
  ia: "hidden ia:contents",
  web3: "hidden web3:contents",
};

export function WorldOnly({ world, children }: { world: WorldId; children: ReactNode }) {
  return <span className={visibility[world]}>{children}</span>;
}
