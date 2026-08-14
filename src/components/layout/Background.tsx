export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <div
        className="absolute inset-0 grayscale"
        style={{
          backgroundImage: "url('/bg-portrait.png')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "28% 8%",
          opacity: 0.1,
        }}
      />
      <div className="absolute inset-0 bg-paper/55 dark:bg-ink/70" />
    </div>
  );
}
