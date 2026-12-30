"use client";

import { Header, Hero, WorldSwitcher } from "@components/sections";
import { Backdrop } from "./backdrop";

export function Cover() {
  return (
    <div className="relative isolate overflow-clip px-gutter">
      <Backdrop />
      <div className="mx-auto flex min-h-svh max-w-screen-2xl flex-col">
        <Header />
        <Hero />
        <WorldSwitcher />
      </div>
    </div>
  );
}
