export function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-glow ia:bg-halo"
    >
      <div className="size-full bg-dots web3:bg-grid" />
    </div>
  );
}
