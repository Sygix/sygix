import { worldStorageKey, worlds } from "@config/worlds";

function restoreWorld(storageKey: string, ids: string[]) {
  const root = document.documentElement;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null")?.state?.world;
    if (ids.includes(saved)) root.dataset.world = saved;
  } catch {}
  const themeColor = document.createElement("meta");
  themeColor.name = "theme-color";
  themeColor.content = getComputedStyle(root).backgroundColor;
  document.head.prepend(themeColor);
}

export function WorldScript() {
  const args = JSON.stringify([worldStorageKey, worlds.map(({ id }) => id)]);
  return <script>{`(${restoreWorld.toString()})(...${args})`}</script>;
}
