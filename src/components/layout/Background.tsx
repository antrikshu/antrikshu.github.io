export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div
        className="absolute top-[-6%] right-[-4%] h-[112%] w-[min(62vw,780px)] grayscale"
        style={{ opacity: 0.1 }}
      >
        <img
          src="/bg-portrait.png"
          alt=""
          className="h-full w-full object-cover object-[32%_6%]"
        />
      </div>
    </div>
  );
}
