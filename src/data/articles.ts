// ✏️ Add a new article by pasting an object at the TOP of this list.
// • Only want a card that links to Substack? Leave `blocks` out.
// • Want a full on-site write-up (text, colours, screenshots, Loom)? Add `blocks`.
//
// Block types:
//   { type: "heading", text }
//   { type: "paragraph", text }   inline: **bold**  ==highlight==  `code`  {{blue:coloured}}  {{green:..}}  {{amber:..}}  {{red:..}}
//   { type: "list", items: [] }
//   { type: "image", src, alt, caption? }          src: "/articles/shot.png" (in /public) or any https URL
//   { type: "loom", id, title }                    id is the part after loom.com/share/
//   { type: "callout", tone: "blue"|"green"|"amber"|"red", title?, text }
import { site } from "./site";

export type Block =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "loom"; id: string; title: string }
  | {
      type: "callout";
      tone: "blue" | "green" | "amber" | "red";
      title?: string;
      text: string;
    };

export interface Article {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO yyyy-mm-dd
  tags: string[];
  substackUrl: string;
  cover?: string;
  readingTime?: string;
  blocks?: Block[];
}

export const articles: Article[] = [
  {
    slug: "swiftdata-water-tracker-lessons",
    title: "What building a water tracker taught me about SwiftData",
    summary:
      "Three things I got wrong, and what I would do differently when modelling daily health data in SwiftUI.",
    date: "2026-12-05",
    tags: ["iOS", "SwiftData", "Health"],
    readingTime: "4 min read",
    substackUrl: `${site.substack}/p/swiftdata-water-tracker-lessons`,
    blocks: [
      {
        type: "paragraph",
        text: "Health data looks simple until you try to store it. A glass of water is one row, but **a day of water** is a story: totals, goals, time zones and edits.",
      },
      {
        type: "callout",
        tone: "blue",
        title: "The short version",
        text: "Store small, immutable entries. Calculate totals when you read them.",
      },
      { type: "heading", text: "What I got wrong" },
      {
        type: "list",
        items: [
          "I saved a running total instead of each entry.",
          "I ignored time zones, so travel days broke my charts.",
          "I forgot `@Query` already sorts and filters for me.",
        ],
      },
      {
        type: "callout",
        tone: "amber",
        title: "Watch out",
        text: "Changing a model after release needs a migration plan. {{amber:Plan it before your first App Store build.}}",
      },
      // { type: "image", src: "/articles/swiftdata-schema.png", alt: "SwiftData model diagram", caption: "My final model" },
      // { type: "loom", id: "YOUR_LOOM_ID", title: "Walkthrough of the app" },
      {
        type: "paragraph",
        text: "Next up: adding HealthKit so entries sync with the Health app. {{green:I will share what works}} and what does not.",
      },
    ],
  },
  {
    slug: "swiftdata-water-tracker-lessons",
    title: "What building a water tracker taught me about SwiftData",
    summary:
      "Three things I got wrong, and what I would do differently when modelling daily health data in SwiftUI.",
    date: "2026-12-05",
    tags: ["iOS", "SwiftData", "Health"],
    readingTime: "4 min read",
    substackUrl: `${site.substack}/p/swiftdata-water-tracker-lessons`,
    blocks: [
      {
        type: "paragraph",
        text: "Health data looks simple until you try to store it. A glass of water is one row, but **a day of water** is a story: totals, goals, time zones and edits.",
      },
      {
        type: "callout",
        tone: "blue",
        title: "The short version",
        text: "Store small, immutable entries. Calculate totals when you read them.",
      },
      { type: "heading", text: "What I got wrong" },
      {
        type: "list",
        items: [
          "I saved a running total instead of each entry.",
          "I ignored time zones, so travel days broke my charts.",
          "I forgot `@Query` already sorts and filters for me.",
        ],
      },
      {
        type: "callout",
        tone: "amber",
        title: "Watch out",
        text: "Changing a model after release needs a migration plan. {{amber:Plan it before your first App Store build.}}",
      },
      // { type: "image", src: "/articles/swiftdata-schema.png", alt: "SwiftData model diagram", caption: "My final model" },
      // { type: "loom", id: "YOUR_LOOM_ID", title: "Walkthrough of the app" },
      {
        type: "paragraph",
        text: "Next up: adding HealthKit so entries sync with the Health app. {{green:I will share what works}} and what does not.",
      },
    ],
  },
  {
    slug: "swiftdata-water-tracker-lessons",
    title: "What building a water tracker taught me about SwiftData",
    summary:
      "Three things I got wrong, and what I would do differently when modelling daily health data in SwiftUI.",
    date: "2026-12-05",
    tags: ["iOS", "SwiftData", "Health"],
    readingTime: "4 min read",
    substackUrl: `${site.substack}/p/swiftdata-water-tracker-lessons`,
    blocks: [
      {
        type: "paragraph",
        text: "Health data looks simple until you try to store it. A glass of water is one row, but **a day of water** is a story: totals, goals, time zones and edits.",
      },
      {
        type: "callout",
        tone: "blue",
        title: "The short version",
        text: "Store small, immutable entries. Calculate totals when you read them.",
      },
      { type: "heading", text: "What I got wrong" },
      {
        type: "list",
        items: [
          "I saved a running total instead of each entry.",
          "I ignored time zones, so travel days broke my charts.",
          "I forgot `@Query` already sorts and filters for me.",
        ],
      },
      {
        type: "callout",
        tone: "amber",
        title: "Watch out",
        text: "Changing a model after release needs a migration plan. {{amber:Plan it before your first App Store build.}}",
      },
      // { type: "image", src: "/articles/swiftdata-schema.png", alt: "SwiftData model diagram", caption: "My final model" },
      // { type: "loom", id: "YOUR_LOOM_ID", title: "Walkthrough of the app" },
      {
        type: "paragraph",
        text: "Next up: adding HealthKit so entries sync with the Health app. {{green:I will share what works}} and what does not.",
      },
    ],
  },
  {
    slug: "longevity-apps-start-simple",
    title: "Longevity apps should start with sleep, movement and water",
    summary:
      "Why the most useful health apps focus on a few daily habits before adding more dashboards.",
    date: "2026-11-20",
    tags: ["Longevity", "Product", "Wellness"],
    readingTime: "3 min read",
    substackUrl: `${site.substack}/p/longevity-apps-start-simple`,
  },
];

export const sortedArticles = [...articles].sort((a, b) =>
  b.date.localeCompare(a.date),
);
