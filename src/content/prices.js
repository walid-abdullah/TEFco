const shortForm = (item, items) => [
  { name: `Single ${item}`, price: 30, unit: `per ${item}`, note: `One edited ${item}.`, isPopular: false },
  { name: `10 ${items}`, price: 250, unit: `for 10 ${items}`, note: `$25 per ${item}.`, isPopular: false },
  { name: `20 ${items} a month`, price: 450, unit: "per month", note: `$22.50 per ${item}.`, isPopular: true },
];

export const pricesDefaults = {
  monthlyPackages: [
    { name: "Starter", audience: "For a steady short-form rhythm.", monthlyPrice: 499, isPopular: false, features: ["20 short-form videos + 2 long-form videos", "First cut in 24–48 hours", "Captions and sound design", "Timecoded review", "Unlimited revisions", "Pause or cancel anytime"] },
    { name: "Growth", audience: "For teams publishing every week.", monthlyPrice: 999, isPopular: true, features: ["30 short-form videos + 4 long-form videos or 2 podcast episodes", "First cut in 24–48 hours", "Audio cleanup and color finishing", "Dedicated WhatsApp channel", "Unlimited revisions", "Pause or cancel anytime"] },
    { name: "Scale", audience: "For a full content operation.", monthlyPrice: 1499, isPopular: false, features: ["40 short-form videos + 8 long-form videos or 4 podcast episodes", "First cut in 24–48 hours", "A dedicated editing team", "Source files on request", "Unlimited revisions", "Pause or cancel anytime"] },
  ],
  singleProjects: {
    podcast: [
      { name: "One episode", price: 200, unit: "per episode", note: "A full episode edit.", isPopular: false },
      { name: "Episode + reels", price: 250, unit: "per episode", note: "A full episode with 5–7 reels.", isPopular: true },
    ],
    reelsAndShorts: shortForm("reel", "reels"),
    ugcAds: shortForm("ad", "ads"),
    talkingHead: [{ name: "Long-form video", price: 100, unit: "per video", note: "A finished video of 5–10 minutes.", isPopular: false }],
    motionGraphics: [{ name: "Motion graphics video", price: 500, unit: "per video", note: "Up to 2 minutes.", isPopular: false }],
  },
};

export const pricesSections = {
  monthlyPackages: "Monthly packages",
  singleProjects: "Single project prices, by service",
  "monthlyPackages.monthlyPrice": "Price per month ($)",
  "monthlyPackages.isPopular": "Highlight this package",
  "monthlyPackages.audience": "Who it is for",
};

// The service names used across the site, matched to the Admin groups.
export const SERVICE_GROUPS = [
  { key: "podcast", service: "Podcast", link: "/services/podcasts" },
  { key: "reelsAndShorts", service: "Reels & Shorts", link: "/services/reels-shorts" },
  { key: "ugcAds", service: "UGC Ads", link: "/services/ugc-ads" },
  { key: "talkingHead", service: "Talking Head", link: "/services/talking-head" },
  { key: "motionGraphics", service: "Motion Graphics", link: "/services/motion-graphics" },
];
