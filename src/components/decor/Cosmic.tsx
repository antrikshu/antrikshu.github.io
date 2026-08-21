export function Planet({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute rounded-full bg-[radial-gradient(circle_at_32%_28%,#e8d3b0_0%,#c45a27_38%,#3a2418_72%,#14110f_100%)] ${className}`}
      aria-hidden
    />
  );
}

export function SunFill() {
  return (
    <div
      className="absolute inset-0 bg-[radial-gradient(circle_at_38%_30%,#f2ebdc_0%,#e8a060_22%,#c45a27_52%,#3a2418_100%)]"
      aria-hidden
    />
  );
}

export function PortalFill() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_28%,#c45a27_29%,#c45a27_32%,transparent_33%,transparent_48%,#c45a27_49%,#3a2418_100%)]" aria-hidden />
  );
}

export function Orbits({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      <div className="orbit spin-slow absolute top-1/2 left-1/2 size-[118%] -translate-x-1/2 -translate-y-1/2" />
      <div className="orbit absolute top-1/2 left-1/2 size-[92%] -translate-x-1/2 -translate-y-1/2" />
      <div className="orbit absolute top-1/2 left-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}

export function Skyline() {
  return (
    <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] w-full text-void" viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden>
      <path
        fill="currentColor"
        d="M0 160V92h18V60h14v32h12V48h22v44h10V36h18v56h14V70h20v42h16V54h24v50h12V80h18v36h14V64h22v48h10V88h16v72H0Z"
        opacity="0.88"
      />
    </svg>
  );
}
