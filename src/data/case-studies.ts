// ✏️ One mini case study per app. The key is the app's `slug` from apps.ts.
// Everything below is drafted from your project notes: edit freely, and delete any field you don't need
// (sections with no content are hidden automatically). Add real screenshots under /public/apps/<slug>/.

export interface CaseStudy {
  tagline: string;
  role: string;
  overview: string;
  problem: string;
  goal: string;
  solution: string;
  features?: { title: string; text: string }[];
  decisions: { title: string; text: string }[];
  stack: string[];
  architecture?: string;
  screenshots?: { src: string; alt: string; caption?: string }[];
  video?: { id: string; title: string }; // Loom id
  next?: string[];
  note?: string; // short disclaimer, shown in a callout
}

const healthNote =
  "This app is a convenience tool, not medical advice. Always follow guidance from your healthcare professional.";

export const caseStudies: Record<string, CaseStudy> = {
  "mental-wellness": {
    tagline: "A calm, animated iOS app for healthy mental wellness practices.",
    role: "Product design and iOS development",
    overview:
      "Mental-Wellness turns healthy mental wellness practices into a calm, animated iPhone experience built with SwiftUI.",
    problem:
      "Mental wellness practices can feel difficult to start when the steps are vague or the interface adds more noise to the moment.",
    goal: "Make a healthy practice feel clear, approachable and easy to begin.",
    screenshots: [
      {
        src: "/images/apps/mental-wellness1.png",
        alt: "Meditation app welcome screen featuring a peaceful meditation illustration",
        caption: "Welcome & Mindfulness",
      },
      {
        src: "/images/apps/mental-wellness2.png",
        alt: "Meditation dashboard featuring guided practices, anxiety relief and happiness exercises",
        caption: "Personalised Wellness Dashboard",
      },
      {
        src: "/images/apps/mental-wellness3.png",
        alt: "Meditation practices screen featuring mental training, relaxation and gratitude exercises",
        caption: "Guided Meditation Practices",
      },
    ],
    solution:
      "A calm SwiftUI experience with animated guidance, focused practice flows and Swift Charts for a clear view of progress.",
    features: [
      {
        title: "Animated guidance",
        text: "Gentle motion makes each practice feel inviting and keeps the experience calm.",
      },
      {
        title: "Focused practice flows",
        text: "A simple sequence keeps attention on the practice instead of navigation.",
      },
      {
        title: "Progress charts",
        text: "Swift Charts turns practice history into a clear, readable view.",
      },
      {
        title: "Calm visual design",
        text: "A restrained interface creates space for reflection and reduces visual noise.",
      },
    ],
    decisions: [
      {
        title: "SwiftUI for the experience",
        text: "Declarative views keep the interface focused and make animated states easier to compose.",
      },
      {
        title: "Swift Charts for progress",
        text: "Native charts keep the history view lightweight and consistent with the iOS experience.",
      },
      {
        title: "Motion with restraint",
        text: "Animation supports the practice without competing with it or creating unnecessary distraction.",
      },
      {
        title: "A clear first step",
        text: "The flow starts with one approachable action instead of asking the user to plan an entire routine.",
      },
    ],
    stack: ["SwiftUI", "Swift Charts"],
    architecture:
      "SwiftUI views present the practice flow and animated interface states. Swift Charts renders practice progress in a native, readable view.",
    next: [
      "Release on the App Store",
      "Expand the practice library",
      "Refine the experience with real-world testing",
    ],
    note: "This app supports mental wellness practices and is not a substitute for professional mental health care.",
  },

  "medicine-reminder": {
    tagline: "Simple, private medicine reminders on your iPhone.",
    role: "Product design and iOS development",
    overview:
      "Medicine Reminder shows today's doses clearly and reminds you at the right time, with no account required.",
    problem:
      "Missing a dose is easy when life gets busy. Many reminder apps ask you to sign up, sync data to a server, or bury the one answer you need: what do I take now?",
    goal: 'Answer "what do I take now?" in a single glance, and remind at the right moment.',
    solution:
      "A tab-based app with a daily dose view, one-tap tracking of what you have taken, and local notifications at dose time.",
    features: [
      {
        title: "Today at a glance",
        text: "See the doses due today and what is already done.",
      },
      {
        title: "Daily dose tracking",
        text: "Mark a dose as taken and keep the day's progress clear.",
      },
      {
        title: "Timely reminders",
        text: "Local notifications fire at dose time, even offline.",
      },
      {
        title: "Clear navigation",
        text: "Tabs separate today's doses from managing your medicines.",
      },
    ],
    decisions: [
      {
        title: "Tab-based structure",
        text: "Each tab has one job, so the daily view stays calm and uncluttered.",
      },
      {
        title: "Local notifications",
        text: "Reminders are scheduled on the device, so they work without a backend.",
      },
      {
        title: "Private by design",
        text: "No account and no third-party SDKs, so your medicine list stays with you.",
      },
      {
        title: "SwiftUI with MVVM",
        text: "Dose logic lives in view models, separate from the screens that show it.",
      },
    ],
    stack: ["Swift", "SwiftUI", "MVVM", "UserNotifications"],
    architecture:
      "Tab views observe view models that own the dose schedule and daily status. Notifications are scheduled locally from that schedule.",
    next: [
      "Release on the App Store",
      "Accessibility pass with VoiceOver and larger text",
      "Widgets for the next dose",
    ],
    note: healthNote,
  },

  dailyvitals: {
    tagline: "A spatial health dashboard for Apple Vision Pro.",
    role: "Product design and visionOS development",
    overview:
      "DailyVitals brings your day's health numbers into space, using glass-style panels and a seven-day history.",
    problem:
      "Health numbers usually live in small cards on a phone. Vision Pro offers room to see your day at a glance, but only if the interface is designed for space, not shrunk from a phone.",
    goal: "Make daily vitals calm, readable and easy to scan in a spatial environment.",
    solution:
      "A four-tab dashboard with glass-material panels, Swift Charts for seven days of history, and optional HealthKit integration.",
    features: [
      {
        title: "Four focused tabs",
        text: "Each tab covers one area, so nothing competes for attention.",
      },
      {
        title: "Glass-material interface",
        text: "Panels follow visionOS design and stay readable against any surroundings.",
      },
      {
        title: "Seven-day history",
        text: "Swift Charts shows the past week so trends are easy to spot.",
      },
      {
        title: "Optional HealthKit",
        text: "Connect real data when you want to, or explore the app without it.",
      },
    ],
    decisions: [
      {
        title: "Designed for space",
        text: "Layout, depth and glass material follow visionOS conventions instead of copying an iPhone screen.",
      },
      {
        title: "HealthKit is optional",
        text: "The app works without permissions, and you choose whether to share health data.",
      },
      {
        title: "Short history",
        text: "Seven days is enough to see a pattern without overwhelming the view.",
      },
      {
        title: "No third-party dependencies",
        text: "Fewer moving parts and a lighter project.",
      },
    ],
    stack: [
      "Swift",
      "SwiftUI",
      "visionOS",
      "MVVM",
      "Swift Charts",
      "HealthKit",
    ],
    architecture:
      "SwiftUI views follow MVVM. View models supply the vitals and the seven-day series to the chart views, and read from HealthKit only when you opt in.",
    next: [
      "Test and refine on Apple Vision Pro",
      "Add more vitals and goals",
      "Release on the App Store",
    ],
    note: healthNote,
  },

  walktracker: {
    tagline:
      "A watchOS walking companion with live stats and a goal you set with the Crown.",
    role: "Product design and watchOS development",
    overview:
      "WalkTracker records your walks on Apple Watch, shows live stats while you move, and lets you set a goal by turning the Digital Crown.",
    problem:
      "Starting a walk should be effortless. Phone-first trackers need a screen and a few taps, which is awkward mid-stride.",
    goal: "Start a walk, see what matters and stop, all from the wrist.",
    solution:
      "A watchOS app that uses a workout session for tracking, shows live stats during the walk and sets the goal with the Digital Crown.",
    features: [
      {
        title: "Digital Crown goal picker",
        text: "Set a walking goal with a turn of the Crown, one-handed.",
      },
      {
        title: "Live stats",
        text: "See your progress in real time during the walk.",
      },
      {
        title: "Workout session",
        text: "HKWorkoutSession keeps tracking reliable while you walk.",
      },
      {
        title: "HealthKit integration",
        text: "Walks fit into the Health data you already have.",
      },
    ],
    decisions: [
      {
        title: "HKWorkoutSession for tracking",
        text: "It is the platform's own way to track a workout, and it keeps the app running while you walk.",
      },
      {
        title: "Crown over taps",
        text: "The Digital Crown is the most natural input on a small screen, and works when your hands are busy.",
      },
      {
        title: "Glanceable stats",
        text: "Only the numbers you need during a walk, large enough to read in motion.",
      },
      {
        title: "No third-party dependencies",
        text: "Lean code, a good fit for a watch app.",
      },
    ],
    stack: [
      "Swift",
      "SwiftUI",
      "watchOS",
      "MVVM",
      "HealthKit",
      "HKWorkoutSession",
    ],
    architecture:
      "A view model manages the workout session and publishes live stats to SwiftUI views. Goals are set on the Digital Crown, and results are saved through HealthKit.",
    next: [
      "Real-world testing on longer walks",
      "Pair with an iPhone companion",
      "Add streaks and weekly goals",
    ],
  },

  prangan: {
    tagline: "Society management with an identity of its own.",
    role: "Product and brand design",
    overview:
      "Prangan is a society management system for residential communities, designed to feel warmer and more local than the apps people already know.",
    problem:
      "The category is led by established apps such as MyGate and NoBrokerHood, which makes new entrants look and feel alike. A new app has to earn attention and trust.",
    goal: "Create a clear identity that feels calm, human and different from the competition.",
    solution:
      "A teal-and-terracotta visual system. Teal brings trust and calm, and terracotta adds warmth and a sense of home, a combination that stands apart from competing apps.",
    decisions: [
      {
        title: "Teal for trust",
        text: "A calm, confident primary colour suited to security and everyday community tasks.",
      },
      {
        title: "Terracotta for warmth",
        text: "An earthy accent that makes the app feel like a neighbourhood, not a utility.",
      },
      {
        title: "Deliberate differentiation",
        text: "The palette and tone were chosen to look different from MyGate and NoBrokerHood at a glance.",
      },
    ],
    stack: ["Brand identity", "Visual system", "Mobile app design"],
    next: [
      "Define the core resident and committee journeys",
      "Build the first screens in the new visual system",
      "Test the identity with real residents",
    ],
  },
};
