"use client";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  type MotionProps,
  type Variants,
} from "framer-motion";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export interface HeroStats {
  shipped: number;
  inProgress: number;
  projects: number;
}

export function Hero({ stats }: { stats: HeroStats }) {
  const reduce = useReducedMotion();
  // Heartbeat line draws itself; loops unless the visitor prefers reduced motion.
  const draw = {
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: reduce
      ? { duration: 0 }
      : {
          duration: 2.2,
          ease: "easeInOut",
          repeat: Infinity,
          repeatDelay: 1.4,
        },
  } as unknown as MotionProps;

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-24">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="text-sm font-medium text-primary"
          >
            iOS developer for health, wellness and longevity
          </motion.p>
          <motion.h1
            id="hero-title"
            variants={item}
            className="mt-4 text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Simple iPhone apps for a longer, healthier life.
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            I am {site.name}. Crafting iOS experiences that help people take
            better care of their health, one interaction at a time.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link href="/apps" className={cn(buttonVariants({ size: "lg" }))}>
              Explore my apps
            </Link>
            <Link
              href="/articles"
              className={cn(buttonVariants({ size: "lg", variant: "outline" }))}
            >
              Read my learnings
            </Link>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6"
          >
            <Stat value={stats.shipped} label="Apps shipped" />
            <Stat value={stats.inProgress} label="Apps in progress" />
            <Stat value={stats.projects} label="Projects built" />
          </motion.dl>

          <motion.div variants={item} className="mt-6 flex items-center gap-3">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
              className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          </motion.div>
        </motion.div>

        {/* Photo frame with a heartbeat line drawing across it */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink">
            {site.photo ? (
              <Image
                src={site.photo}
                alt={`Portrait of ${site.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            ) : (
              <div
                role="img"
                aria-label="Photo placeholder"
                className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,hsl(216_100%_46%/0.55),transparent_60%)]"
              >
                <div className="text-center">
                  <p className="font-display text-7xl font-semibold tracking-tight text-white">
                    HN
                  </p>
                  <p className="mt-2 text-sm text-white/70">
                    Add your photo in /public
                  </p>
                </div>
              </div>
            )}
            <svg
              viewBox="0 0 600 160"
              className="absolute inset-x-0 bottom-8 w-full"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M0 80 H190 L215 80 L235 20 L265 140 L290 80 H330 L345 58 L360 80 H600"
                stroke="hsl(216 100% 62%)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                {...draw}
              />
            </svg>
          </div>
          <div className="absolute -bottom-4 left-4 rounded-2xl border border-border bg-background px-4 py-3 shadow-sm">
            <p className="text-sm font-semibold">{site.jobTitle}</p>
            <p className="text-xs text-muted-foreground">{site.location}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <dd className="font-display text-3xl font-semibold tracking-tight">
        {value}
      </dd>
      <dt className="mt-1 text-xs text-muted-foreground">{label}</dt>
    </div>
  );
}
