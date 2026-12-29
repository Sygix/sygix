function clearPlaceholders() {
  document.addEventListener(
    "load",
    ({ target }) => {
      if (!(target instanceof HTMLImageElement)) return;
      if (!target.dataset.nimg || !target.style.backgroundImage) return;
      const clear = () => {
        target.style.backgroundImage = "";
      };
      target.decode().then(clear, clear);
    },
    true,
  );
}

export function PlaceholderScript() {
  return <script>{`(${clearPlaceholders.toString()})()`}</script>;
}
