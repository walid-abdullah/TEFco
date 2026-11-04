import { SITE_URL } from './site';

export const KEYWORDS = [
  'video editing agency USA',
  'video editing agency Europe',
  'video editing agency London',
  'video editing agency New York',
  'short-form video editing agency',
  'reels editing service for creators',
  'podcast video editing retainer',
  'UGC paid ads video production',
  'YouTube long-form video editors',
  'SaaS motion graphics and product demo videos',
  'video production retainer North America',
  'video editing agency UK and EU',
  'high retention social video agency',
  'content repurposing agency USA'
];

export const GLOBAL_META = {
  siteTitle: 'The Editly Foundry Co. | Global Video Production & Editing Agency (US • Europe • Global)',
  siteDescription:
    'The Editly Foundry Co. is a premier global video editing agency serving high-growth brands and top creators across the United States, Europe, North America, and worldwide. 48-hour turnarounds, dedicated editor pods, and conversion-engineered video post-production.',
  ogImage: '/Logo/editly-social-share-v2.png'
};

export const PRIORITY_PAGES = [
  { path: '/', priority: 'P1' },
  { path: '/services', priority: 'P1' },
  { path: '/pricing', priority: 'P1' },
  { path: '/book-a-call', priority: 'P1' },
  { path: '/work', priority: 'P1' },
  { path: '/contact', priority: 'P2' }
];

export const CANONICAL_OVERRIDES = [];

export const ORGANIZATION = {
  name: 'The Editly Foundry Co.',
  url: SITE_URL,
  logo: `${SITE_URL}/Logo/the-editly-foundry-co-horizontal-color-on-white.svg`,
  phone: '+8801886755888',
  email: 'theeditlyfoundry@gmail.com',
  areaServed: ['North America', 'United Kingdom', 'Europe', 'South America'],
  address: {
    street: '47 Macdonough St',
    locality: 'Brooklyn',
    region: 'NY',
    postalCode: '11216',
    country: 'United States'
  },
  founder: {
    name: 'Walid Abdullah',
    url: 'https://www.linkedin.com/in/walid-abdullah/'
  },
  sameAs: [
    'https://www.linkedin.com/company/theeditly-foundry/',
    'https://www.youtube.com/@TheEditlyFoundryCo',
    'https://www.instagram.com/theeditly_foundry/',
    'https://www.facebook.com/editly.foundry/'
  ]
};

export const SERVICE_FAQS = {
  'reels-shorts': [
    {
      question: 'How fast can you deliver Reels or Shorts?',
      answer:
        'Standard turnaround is 24-48 hours. Express options are available for same-day delivery depending on volume and complexity.'
    },
    {
      question: 'Do you provide hook and caption suggestions?',
      answer:
        'Yes — every short-form edit includes a data-driven hook, caption suggestions, and recommended hashtags to maximize reach.'
    },
    {
      question: 'Can you repurpose long-form content into multiple short clips?',
      answer:
        'Absolutely — we specialize in extracting 8–20 micro-clips from a single long-form episode with distinct hooks for each clip.'
    }
  ],
  podcasts: [
    {
      question: 'Do you handle audio mastering and noise removal?',
      answer:
        'Yes — podcast packages include multi-track cleaning, de-noising, normalization, and stereo placement for professional sound.'
    },
    {
      question: 'Can you create timestamps and show notes?',
      answer:
        'We provide chapter timestamps, show notes, and a formatted description ready for publishing platforms.'
    },
    {
      question: 'Will you deliver short promotional clips from each episode?',
      answer:
        'Yes — typical packages include 10–20 repurposed short clips suitable for social distribution.'
    }
  ],
  'talking-head': [
    {
      question: 'What does a talking-head edit include?',
      answer:
        'Talking-head edits include pacing, color grading, cutaways, b-roll, captions, and thumbnail suggestions to increase watch-time.'
    },
    {
      question: 'Do you add chapters and captions?',
      answer: 'Yes — we add chapters, captions (.srt), and SEO-friendly metadata for YouTube.'
    },
    {
      question: 'Can you produce thumbnail designs?',
      answer: 'We provide high-CTR thumbnail concepts as part of our long-form packages.'
    }
  ],
  'ugc-ads': [
    {
      question: 'Do you create multiple ad variations for testing?',
      answer:
        'Yes — ads packages include 3–5 split-test hook variations specially formatted for Meta and TikTok.'
    },
    {
      question: 'Can you design overlays for price and urgency?',
      answer:
        'Yes — price callouts, urgency badges, and CTA overlays are part of our ad production workflows.'
    },
    {
      question: 'Do you support ad-safe aspect ratios?',
      answer: 'We deliver assets in any required aspect ratio: 9:16, 1:1, and 4:5 for ads.'
    }
  ],
  'motion-graphics': [
    {
      question: 'Can you recreate UI interactions for motion demos?',
      answer:
        'Yes — we recreate pixel-perfect UI motion, record smooth cursor flows, and overlay feature callouts for demos.'
    },
    {
      question: 'Do you deliver source files?',
      answer: 'We include source files (.AEP / .PRPROJ / exports) for enterprise packages when requested.'
    },
    {
      question: 'Are voiceovers and music included?',
      answer: 'We can include licensed music and voiceover services as add-ons based on package selection.'
    }
  ]
};

export const BLOGS_DATA = [
  {
    slug: '3-second-hooks-that-stop-the-scroll',
    seoDescription: "The first 3 seconds decide if a Reel, Short or TikTok gets watched. Here is the pattern-interrupt framework we use in our short-form edits.",
    title: '3-Second Hooks That Stop the Scroll: The Retention Playbook',
    category: 'Short-Form Strategy',
    readTime: '6 min read',
    publishedAt: 'Aug 28, 2026',
    author: 'Walid Abdullah',
    authorRole: 'Founder & Creative Lead',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'The secret to viral short-form content on TikTok, YouTube Shorts, and Instagram Reels lies strictly in the first 3 seconds. Here is the exact visual pattern interrupt framework we use to generate millions of views.',
    content: [
      'On modern social media feeds, users make a split-second subconscious decision: keep scrolling or watch. If your video takes 2 seconds just to introduce yourself or display a generic logo transition, you have already lost 70% of potential viewers.',
      'At The Editly Foundry Co., our retention engineering process breaks down high-converting hooks into three distinct dimensions: Visual Pattern Interrupts, Intrigue-Based Verbal Framing, and Kinetic Sound Design.',
      'The Visual Pattern Interrupt: The human brain is trained to filter out predictable talking heads. To arrest the scroll, you must create visual friction within frame one. We use kinetic micro-zooms (a subtle 8% punch-in timed exactly on the first syllable), dynamic B-roll shock starting directly at the climax action, and deep studio contrast lighting.',
      'The Intrigue-Based Verbal Framing: Avoid stating the obvious. Instead of saying "Today I will show you how to edit faster", structure your script around contrast: "95% of creators edit videos completely backwards — here is the exact 48-hour pipeline the top 1% use". This immediately establishes an insider curiosity gap.',
      'Kinetic Sound Design & Typography: Over 60% of social media users browse videos with audio muted initially. High-impact kinetic typography is a mandatory retention anchor. We highlight action verbs in electric cyan (#38BDF8) or gold (#F59E0B) and layer tactile woosh SFX that emphasize text pops without overpowering the vocal mix.',
      'The Verdict: When retention exceeds 85% on a 30-second reel, recommendation algorithms treat your content as high-value inventory. Master the first 3 seconds, and the algorithm will distribute your message to the masses.'
    ]
  },
  {
    slug: 'repurposing-podcast-clips-for-maximum-reach',
    seoDescription: "How to turn one podcast interview into short clips for every feed: finding the best moments, editing multi-cam angles and publishing across platforms.",
    title: 'How to Repurpose 1 Podcast Episode into 15 Viral Micro-Clips',
    category: 'Content Repurposing',
    readTime: '7 min read',
    publishedAt: 'Aug 22, 2026',
    author: 'Walid Abdullah',
    authorRole: 'Founder & Creative Lead',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Long-form podcast interviews are goldmines. Learn our systematic post-production workflow for identifying high-voltage debates, editing multi-cam angles, and scaling audience acquisition across all feeds.',
    content: [
      'Recording a 60-minute podcast episode takes enormous preparation, guest coordination, and studio time. Yet, uploading only the full horizontal YouTube video yields a tiny fraction of its true audience potential.',
      'A single great conversation contains between 10 to 18 stand-alone viral soundbites. By extracting and engineering these moments into vertical 9:16 shorts, you create multiple discovery funnels back to your brand.',
      'Phase 1 — High-Voltage Extraction: We scan raw multi-camera footage for three specific emotional triggers: contrarian truths where the speaker challenges conventional wisdom, actionable step-by-step tactics, and vulnerable personal founder story climaxes.',
      'Phase 2 — Dynamic Multi-Cam Switching: A static wide-angle cut feels flat on a phone screen. We convert horizontal podcast frames into dynamic vertical storytelling with speaker-focus active tracking and dual split-screen reactions during high-tension debates.',
      'Phase 3 — Studio Sound Normalization: Raw room echoes ruin engagement. Every clip is mastered with multiband compression (-14 LUFS standard), AI spectral de-noising, and sub-bass warmth enhancement for intimate vocal clarity.',
      'Result — Compounding Omnichannel Visibility: One podcast recording becomes a full month worth of daily LinkedIn, Instagram, TikTok, and YouTube Shorts posts — multiplying your pipeline without requiring extra filming days.'
    ]
  },
  {
    slug: 'high-converting-motion-graphics-demos',
    seoDescription: "How we turn complex software into clear SaaS demo videos, with smooth cursor motion, UI mockups and highlighted value propositions.",
    seoTitle: "High-Converting SaaS Demo Videos: How We Edit Them",
    title: 'High-Converting SaaS Demos: Engineered Motion That Sells Software',
    category: 'Product Motion',
    readTime: '5 min read',
    publishedAt: 'Aug 15, 2026',
    author: 'Walid Abdullah',
    authorRole: 'Founder & Creative Lead',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'SaaS launch and product videos require silky smooth cursor physics, 3D isometric UI mockups, and highlighted value propositions. Here is how we turn complex software into irresistible visual demos.',
    content: [
      'When potential buyers evaluate a B2B SaaS platform, they do not want a 15-minute raw walkthrough with shaky mouse clicks and awkward pauses. They want a crisp, Apple-grade motion showcase that demonstrates value in under 60 seconds.',
      'Silky Smooth Spring-Based Cursor Physics: Standard desktop recording capturing jerky mouse movements looks amateur. We recreate the software interactions in Adobe After Effects with customized Bezier ease curves, magnified click ripples, and auto-zoom framing on key workflow breakthroughs.',
      '3D Isometric Elevation & Glass Layering: To make flat web software feel tactile and high-end, we separate UI components into distinct 3D depth layers with floating navigation sidebars, ambient drop shadows, and dark mode glow accents.',
      'Benefit-Driven Narrative Callouts: Features tell, but visual outcomes sell. We pair motion graphics with animated metric badges (e.g., "Automate 80% of Support Tickets", "Deploy in 2 Clicks").',
      'Conclusion: A high-converting product demo video permanently elevates your landing page conversion rate and provides sales reps with the ultimate deal-closing asset.'
    ]
  },
  {
    slug: 'the-cinematic-color-grading-checklist',
    seoDescription: "A color grading checklist for DaVinci Resolve: color spaces, skin-tone isolation, contrast curves and export color management for a filmic look.",
    title: 'The Cinematic Color Grading Checklist: From Log to Luxury 4K',
    category: 'Post-Production',
    readTime: '8 min read',
    publishedAt: 'Aug 10, 2026',
    author: 'Walid Abdullah',
    authorRole: 'Founder & Creative Lead',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Achieve the signature filmic look using our specialized agency color grading workflow for DaVinci Resolve. Color spaces, skin-tone isolation, contrast curves, and export color management.',
    content: [
      'Color grading is the subconscious visual language that tells the viewer whether a brand is cheap or prestigious. A poorly balanced video with blown-out highlights or muddy skin tones instantly breaks viewer trust.',
      'Step 1 — Color Space Management: Always work in a wide gamut color space like DaVinci Wide Gamut (DWG) / Intermediate. Converting Sony S-Log3, Canon C-Log2, or RED IPP2 into DWG preserves dynamic range in both deepest shadows and brightest highlights.',
      'Step 2 — Accurate Skin-Tone Separation: Skin tones must always sit on the universal vector-scope skin indicator line, regardless of ethnic background or lighting temperature. We use 3D qualifiers to isolate skin and apply subtle Face Refinement without losing natural skin texture.',
      'Step 3 — Filmic Split Toning & Glow Halation: The signature Editly Foundry look pairs rich royal blue-cyan shadows with soft warm golden highlights, layered with 35mm optical film grain scans and subtle edge halation.',
      'Consistency Across All Displays: By mastering with strict Rec.709 Gamma 2.4 and sRGB color tagging, our deliverables look identically vibrant on iPhone Super Retina OLED screens, MacBooks, and external studio displays.'
    ]
  },
  {
    slug: 'scaling-video-production-with-dedicated-retainers',
    seoDescription: "Juggling freelancers causes bottlenecks and uneven quality. See how a dedicated editing team on a monthly retainer gives you predictable output.",
    seoTitle: "Why Brands Are Replacing Freelancers With Editing Retainers",
    title: 'Why Top Creators & B2B Brands Are Ditching Freelancers for Agency Retainers',
    category: 'Agency Insights',
    readTime: '6 min read',
    publishedAt: 'Aug 04, 2026',
    author: 'Walid Abdullah',
    authorRole: 'Founder & Creative Lead',
    authorAvatar: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Managing multiple erratic freelancers on Upwork causes bottlenecks and inconsistent quality. Discover how a dedicated editing pod with a 48-hour SLA unlocks predictable growth.',
    content: [
      'When your content strategy requires 16 to 30 high-retention videos per month, relying on ad-hoc freelancers is a recipe for burnout: missed deadlines right before key campaigns, inconsistent font styles, and constant re-briefing.',
      'The Dedicated Retainer Model: A dedicated video production retainer provides an entire synchronized creative team for a predictable flat monthly investment.',
      'Key Retainer Benefits: Dedicated Senior Lead Editor and Motion Specialist trained exclusively on your brand aesthetic, guaranteed 48-hour turnaround managed via Frame.io, and unlimited revision rounds.',
      'Build Your Media Machine: Content creation should be your superpower, not your operational bottleneck. Partnering with a dedicated production pod lets you focus 100% on recording, while we handle world-class post-production.'
    ]
  }
];
