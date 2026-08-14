import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { prefersReducedMotion } from "@/lib/motion";
import { useTheme } from "./ThemeProvider";

export function CurtainToggle() {
  const { theme, setTheme } = useTheme();
  const [wiping, setWiping] = useState(false);
  const next = theme === "dark" ? "light" : "dark";

  function toggle() {
    if (wiping) return;
    if (prefersReducedMotion()) {
      setTheme(next);
      return;
    }
    setWiping(true);
    window.setTimeout(() => {
      setTheme(next);
    }, 380);
    window.setTimeout(() => {
      setWiping(false);
    }, 820);
  }

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        data-cursor="button"
        aria-label={`Switch to ${next} theme`}
        className="relative z-30 flex size-11 items-center justify-center border-2 border-gold text-gold transition-colors hover:bg-gold hover:text-ink"
      >
        {theme === "dark" ? <Sun size={18} strokeWidth={2.4} /> : <Moon size={18} strokeWidth={2.4} />}
      </button>
      <AnimatePresence>
        {wiping ? (
          <motion.div
            key={next}
            className="pointer-events-none fixed inset-0 z-[80]"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            style={{ background: next === "dark" ? "#0c0b0a" : "#f4efe4" }}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}
