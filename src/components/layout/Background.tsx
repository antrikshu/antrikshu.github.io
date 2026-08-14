export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
        style={{ backgroundImage: "url('/bg-portrait.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/92 to-paper/70 dark:from-ink dark:via-ink/92 dark:to-ink/55" />
    </div>
  );
}
