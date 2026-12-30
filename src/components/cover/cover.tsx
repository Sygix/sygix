import { Header, Hero, WorldSwitcher } from "@components/sections";
import type { WorldContents } from "@config/world-contents";
import { Backdrop } from "./backdrop";

export function Cover({ contents }: { contents: WorldContents }) {
  return (
    <div className="relative isolate overflow-clip px-gutter">
      <Backdrop />
      <div className="mx-auto flex min-h-svh max-w-screen-2xl flex-col">
        <Header />
        <Hero contents={contents} />
        <WorldSwitcher />
      </div>
    </div>
  );
}
