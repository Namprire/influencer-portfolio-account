export type Work = {
  title: string
  category: string
  platform: string
  metric: string
  image: string
  span?: "wide" | "tall" | "normal"
}

export const works: Work[] = [
  {
    title: "Glow Ritual — Skincare Launch",
    category: "Beauty",
    platform: "TikTok · Reels",
    metric: "2.4M views",
    image: "/work-beauty.png",
    span: "tall",
  },
  {
    title: "Morning Fuel Series",
    category: "Food & Bev",
    platform: "Instagram Reels",
    metric: "890K views",
    image: "/work-food.png",
    span: "normal",
  },
  {
    title: "Off-Duty Edit",
    category: "Fashion",
    platform: "TikTok",
    metric: "1.7M views",
    image: "/work-fashion.png",
    span: "wide",
  },
  {
    title: "Unboxed & Reviewed",
    category: "Tech",
    platform: "YouTube Shorts",
    metric: "620K views",
    image: "/work-tech.png",
    span: "normal",
  },
  {
    title: "Coastline Diaries",
    category: "Travel",
    platform: "Reels · Stories",
    metric: "3.1M views",
    image: "/work-travel.png",
    span: "tall",
  },
  {
    title: "Reset Routine",
    category: "Wellness",
    platform: "TikTok · Reels",
    metric: "1.2M views",
    image: "/work-fitness.png",
    span: "normal",
  },
]

export const brands: string[] = [
  "GLOSSIER",
  "OLIPOP",
  "NOTION",
  "AWAY",
  "REFORMATION",
  "OURA",
  "AESOP",
  "GYMSHARK",
  "SAMSUNG",
]

export const stats: { value: string; label: string }[] = [
  { value: "1.2M", label: "Total followers" },
  { value: "8.4%", label: "Avg. engagement" },
  { value: "60M+", label: "Views last 12 mo." },
  { value: "120+", label: "Brand campaigns" },
]

export const services: {
  title: string
  price: string
  desc: string
  items: string[]
}[] = [
  {
    title: "UGC Content Pack",
    price: "from $650",
    desc: "Authentic, scroll-stopping video content shot for your brand — no posting required.",
    items: ["3 vertical videos", "2 rounds of revisions", "Raw + edited files", "Usage rights included"],
  },
  {
    title: "Creator Partnership",
    price: "from $1,800",
    desc: "Full campaign posted to my channels with concepting, scripting, and analytics.",
    items: ["Posted to my platforms", "Story + feed placement", "Performance report", "Whitelisting available"],
  },
  {
    title: "Retainer / Ambassador",
    price: "let's talk",
    desc: "Ongoing monthly content and partnership for brands who want a consistent creative voice.",
    items: ["Monthly deliverables", "Priority scheduling", "Discounted per-asset rate", "Dedicated strategy calls"],
  },
]
