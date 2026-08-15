export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-paper" />
      <div
        className="absolute top-[-6%] right-[-4%] h-[112%] w-[min(62vw,780px)] grayscale dark:hidden"
        style={{ opacity: 0.1 }}
      >
        <img src="/bg-portrait.png" alt="" className="h-full w-full object-cover object-[32%_6%]" />
      </div>
      <div
        className="absolute top-[-6%] right-[-4%] hidden h-[112%] w-[min(52vw,640px)] grayscale dark:block"
        style={{ opacity: 0.07 }}
      >
        <img src="/bg-portrait.png" alt="" className="h-full w-full object-cover object-[32%_6%]" />
      </div>
    </div>
  );
}
