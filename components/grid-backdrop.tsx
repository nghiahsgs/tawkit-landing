export function GridBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(17,17,17,0.04) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(17,17,17,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "8.333% 24px",
      }}
    />
  );
}
