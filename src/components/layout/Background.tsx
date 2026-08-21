export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-cream" aria-hidden>
      <img data-site-bg src="/bg-sun.jpg" alt="" className="photo-fill" style={{ opacity: 0.05 }} />
      <div className="grid-sky absolute inset-0 opacity-40" />
    </div>
  );
}
