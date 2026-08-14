export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div
        className="absolute right-[-18%] bottom-[-8%] h-[70%] w-[85%] grayscale sm:top-[-6%] sm:right-[-4%] sm:bottom-auto sm:h-[112%] sm:w-[min(62vw,780px)]"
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
