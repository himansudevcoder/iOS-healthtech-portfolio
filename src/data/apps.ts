// ✏️ Add or edit your apps here.
// status: "published" → shows Download + "On the App Store"
//         "upcoming" | "coming-soon" → shows a disabled button and a status badge
// kind:   "app-store" → App Store apps / upcoming apps section
//         "project"   → Projects section (side projects, experiments, open source)
import { site } from "./site";

export type AppStatus = "published" | "upcoming" | "coming-soon";
export type AppKind = "app-store" | "project";
export type AppIcon =
  | "water"
  | "pill"
  | "vitals"
  | "walk"
  | "building"
  | "sparkles";

export interface AppItem {
  slug: string;
  name: string;
  headline: string;
  subheadline: string;
  status: AppStatus;
  kind: AppKind;
  featured?: boolean;
  platform: string;
  icon: AppIcon;
  image?: string; // e.g. "/apps/hydroflow.png" (put the file in /public/apps)
  iconImage?: string; // square app icon (1024x1024) for the Apps page card, e.g. "/apps/hydroflow-icon.png"
  demoUrl?: string; // optional middle button, e.g. a web version or TestFlight link
  demoLabel?: string; // label for that button, default "Try it free"
  appStoreUrl?: string; // required for "Download" to be active
  learnMoreUrl?: string; // defaults to the on-site case study at /apps/<slug>
  githubUrl?: string;
  stack?: string[];
}

export const apps: AppItem[] = [
  {
    slug: "mental-wellness",
    name: "Mental-Wellness",
    headline: "Healthy mental wellness practices.",
    subheadline:
      "A calm, animated iOS mental practice app, built with SwiftUI.",
    status: "upcoming",
    kind: "app-store",
    featured: true,
    platform: "iPhone",
    image: "/images/apps/mentalwellnesshomeicon.png",
    icon: "water",
    stack: ["SwiftUI", "Swift Charts"],
  },
  {
    slug: "medicine-reminder",
    name: "Medicine Reminder",
    headline: "Never miss a dose.",
    subheadline: "Simple, private medicine reminders that stay on your device.",
    status: "upcoming",
    kind: "app-store",
    featured: true,
    platform: "iPhone",
    icon: "pill",
    stack: ["SwiftUI", "Notifications"],
  },
  {
    slug: "dailyvitals",
    name: "DailyVitals",
    headline: "Your daily health, in space.",
    subheadline:
      "A visionOS dashboard that turns everyday vitals into a spatial view.",
    status: "coming-soon",
    kind: "app-store",
    featured: true,
    platform: "Apple Vision Pro",
    icon: "vitals",
    stack: ["visionOS", "SwiftUI"],
  },
  {
    slug: "walktracker",
    name: "WalkTracker",
    headline: "Walk more, on your wrist.",
    subheadline:
      "A watchOS walk-tracking project exploring movement and daily habits.",
    status: "upcoming",
    kind: "project",
    platform: "Apple Watch",
    icon: "walk",
    githubUrl: site.github,
    stack: ["watchOS", "SwiftUI"],
  },
  {
    slug: "prangan",
    name: "Prangan",
    headline: "Society management, made simple.",
    subheadline: "A society management system for residents and committees.",
    status: "upcoming",
    kind: "project",
    platform: "Mobile",
    icon: "building",
    githubUrl: site.github,
  },
];

export const featuredApps = apps.filter((a) => a.featured);
export const appsShipped = apps.filter(
  (a) => a.kind === "app-store" && a.status === "published",
).length;
export const appsInProgress = apps.filter(
  (a) => a.kind === "app-store" && a.status !== "published",
).length;
export const projectsCount = apps.filter((a) => a.kind === "project").length;
