import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { Magnetic } from "@/components/cursor/Magnetic";

export function Hero() {
  return (
    <section id="top" className="relative z-10 overflow-hidden px-4 pt-28 pb-12 sm:px-6 sm:pt-32 md:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="min-w-0">
          <p className="section-kicker">Customer support & cloud engineer</p>
          <h1 className="mt-5 font-hero text-[clamp(2.6rem,10vw,6.6rem)] leading-[0.86] font-extrabold tracking-[-0.04em] uppercase text-ink dark:text-white">
            Antriksh
            <br />
            Upadhyay<span className="text-accent">.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-ink/70 sm:text-lg dark:text-white/70">
            {profile.tagline} {profile.hiringLine}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Magnetic>
              <a
                href="#experience"
                data-cursor="button"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-7 py-3.5 text-xs font-bold tracking-[0.18em] uppercase text-white sm:w-auto"
              >
                View my work
                <ArrowUpRight size={16} />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resume}
                download="Antriksh-Upadhyay-Resume.pdf"
                data-cursor="button"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-ink/20 px-7 py-3.5 text-xs font-bold tracking-[0.18em] uppercase sm:w-auto dark:border-white/25"
              >
                <Download size={16} />
                Download resume
              </a>
            </Magnetic>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <svg className="absolute -top-8 -left-10 h-40 w-40 text-accent sm:h-56 sm:w-56" viewBox="0 0 200 200" aria-hidden>
            <path
              fill="currentColor"
              d="M42.3,-62.4C54.6,-54.2,64.1,-41.3,70.2,-26.8C76.3,-12.3,79,3.8,74.6,18.1C70.2,32.4,58.7,44.9,45.4,54.6C32.1,64.3,16.1,71.2,0.4,70.7C-15.3,70.1,-30.6,62.1,-44.4,52C-58.2,41.9,-70.4,29.7,-75.1,14.6C-79.8,-0.5,-77,-18.5,-68.6,-33.1C-60.2,-47.7,-46.2,-58.9,-31.5,-66.1C-16.8,-73.3,-1.4,-76.5,12.3,-73.4C26,-70.3,30,-70.6,42.3,-62.4Z"
              transform="translate(100 100)"
            />
          </svg>
          <svg className="absolute -right-6 -bottom-10 h-32 w-32 text-accent sm:h-44 sm:w-44" viewBox="0 0 200 200" aria-hidden>
            <path
              fill="currentColor"
              d="M39.9,-58.1C51.6,-50.3,60.5,-37.7,66.4,-23.4C72.3,-9.1,75.2,6.8,71.1,21.1C67,35.4,55.9,48.1,42.5,57.4C29.1,66.7,13.4,72.6,-1.8,75C-17,77.4,-34,76.3,-47.2,67.8C-60.4,59.3,-69.8,43.4,-74.6,26.3C-79.4,9.2,-79.6,-9.1,-73.2,-24.7C-66.8,-40.3,-53.8,-53.2,-39.4,-60.3C-25,-67.4,-9.2,-68.7,3.8,-73.9C16.8,-79.1,28.2,-65.9,39.9,-58.1Z"
              transform="translate(100 100)"
            />
          </svg>
          <div className="relative overflow-hidden rounded-[2rem] grayscale">
            <img src="/bg-portrait.png" alt="Antriksh Upadhyay" className="h-[28rem] w-full object-cover object-[32%_6%] sm:h-[34rem]" />
          </div>
          <div className="absolute -right-3 top-8 hidden size-28 items-center justify-center sm:flex">
            <svg viewBox="0 0 140 140" className="spin-slow size-28 fill-accent">
              <defs>
                <path id="circlePath" d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0" />
              </defs>
              <text fontSize="11" letterSpacing="3" fontWeight="700">
                <textPath href="#circlePath">AVAILABLE FOR WORK • HIRE ME • </textPath>
              </text>
            </svg>
            <ArrowUpRight className="absolute text-accent" size={22} />
          </div>
        </div>
      </div>
    </section>
  );
}
