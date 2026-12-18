// ✏️ Edit this file first: your links, copy and contact details live here.
export const site = {
  name: "Himansu Naik",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://himansunaik.com",
  title: "Himansu Naik | iOS Developer building health & longevity apps",
  description:
    "Himansu Naik is an iOS developer in Bhubaneswar, India, building simple, private SwiftUI apps for health, wellness and longevity. Explore his apps and iOS + health learnings.",
  jobTitle: "iOS Developer",
  // employer: "Prath Technologies Private Limited",
  employer: "as an individual",
  email: "himansudevcoder@gmail.com",
  location: "Bhubaneswar, India",
  // TODO: replace these with your real profile URLs
  linkedin: "https://www.linkedin.com/in/your-linkedin-handle",
  github: "https://github.com/your-github-handle",
  substack: "https://your-name.substack.com",
  // Put a photo in /public (for example /public/himansu.jpg) and set "/himansu.jpg". null shows the placeholder.
  photo: "/images/himansu-naik2.png" as string | null,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/apps", label: "Apps" },
  { href: "/articles", label: "Articles" },
  { href: "/contact", label: "Contact" },
] as const;

export const sameAs = [site.linkedin, site.github, site.substack];
