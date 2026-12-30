export function ActiveMarker() {
  return (
    <span
      aria-hidden="true"
      className="absolute -top-0.25 flex h-0.5 w-4/5 items-center justify-center bg-current shadow-glow"
    >
      <span className="size-2 rotate-45 bg-current shadow-glow" />
    </span>
  );
}
