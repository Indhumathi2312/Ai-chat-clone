export type MessageAction =
  | "copy"
  | "edit"
  | "regenerate"
  | "thumbs_up"
  | "thumbs_down"
  | "more";

export interface ChatMessageItem {
  id: number;
  type: "user" | "ai" | "thinking";
  content: string;
  actions: MessageAction[];
}

export interface ChatConversation {
  id: string;
  title: string;
  messages: ChatMessageItem[];
  pinned?: boolean;
  project?: string;
}

export interface ProjectSubmenuItem {
  id: string;
  title: string;
}

export interface ProjectWorkspace {
  name: string;
  count: string;
  hasSubmenu: boolean;
  submenuItems?: ProjectSubmenuItem[];
}

export const CHATS_STORAGE_KEY = "all_chats_v3";

export const INITIAL_PROJECTS: ProjectWorkspace[] = [
  {
    name: "Pimjo",
    count: "03",
    hasSubmenu: true,
    submenuItems: [
      { id: "pj-1", title: "Project Overview" },
      { id: "pj-2", title: "Marketing Assets" },
      { id: "pj-3", title: "Q1 Strategy" },
    ],
  },
  {
    name: "Meku",
    count: "02",
    hasSubmenu: true,
    submenuItems: [
      { id: "mk-2", title: "Sustainable Fashion: Trends and Innovations" },
    ],
  },
  {
    name: "Formbold",
    count: "04",
    hasSubmenu: true,
    submenuItems: [
      { id: "fb-1", title: "Form Components" },
      { id: "fb-2", title: "Landing Page Design" },
      { id: "fb-3", title: "API Documentation" },
      { id: "fb-4", title: "Feedback Loop" },
    ],
  },
  {
    name: "Tailadmin",
    count: "03",
    hasSubmenu: true,
    submenuItems: [
      { id: "ta-1", title: "Dashboard v2" },
      { id: "ta-2", title: "User Permissions" },
      { id: "ta-3", title: "Analytics Integration" },
    ],
  },
];

export const MOVE_TARGET_PROJECTS = ["Pimjo", "Aymo"] as const;

export const INITIAL_CHATS: ChatConversation[] = [
  {
    id: "demo-1",
    title: "Getting Started Conversation",
    messages: [
      {
        id: 1,
        type: "user",
        content: "What do you think about the future of AI?",
        actions: ["copy", "edit"],
      },
      {
        id: 2,
        type: "ai",
        content:
          "The future of AI is incredibly promising, with potential breakthroughs in healthcare, education, and sustainability. However, it also requires careful ethical consideration...",
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      },
    ],
  },
  {
    id: "demo-2",
    title: "AI Inspirations",
    messages: [
      {
        id: 1,
        type: "user",
        content: "Is remote work here to stay?",
        actions: ["copy", "edit"],
      },
      {
        id: 2,
        type: "ai",
        content:
          "Remote work has fundamentally shifted how companies operate. While some are returning to offices, hybrid models are becoming the new standard for many knowledge-based industries...",
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      },
    ],
  },
  {
    id: "demo-3",
    title: "Analytics Report",
    messages: [
      {
        id: 1,
        type: "user",
        content: "Tell me about sustainable fashion.",
        actions: ["copy", "edit"],
      },
      {
        id: 2,
        type: "ai",
        content:
          "Sustainable fashion focuses on reducing the environmental impact of clothing production and ensuring fair labor practices throughout the supply chain...",
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      },
    ],
  },
  {
    id: "pj-1",
    title: "Project Overview",
    messages: [
      {
        id: 1,
        type: "user",
        content: "Can you give me an overview of Project Pimjo?",
        actions: ["copy", "edit"],
      },
      {
        id: 2,
        type: "ai",
        content:
          "Project Pimjo is focused on developing a next-generation AI chat interface that prioritizes performance and user experience. Currently, we are in the prototyping phase...",
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      },
    ],
  },
  {
    id: "mk-1",
    title: "The Future of AI and Its Impact on Society",
    messages: [
      {
        id: 1,
        type: "user",
        content: "How will AI affect the workforce?",
        actions: ["copy", "edit"],
      },
      {
        id: 2,
        type: "ai",
        content:
          "AI will likely automate routine tasks but also create new roles focused on AI management, ethics, and human-AI collaboration. The key will be reskilling and adaptation...",
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      },
    ],
  },
  {
    id: "ta-1",
    title: "Dashboard v2",
    messages: [
      {
        id: 1,
        type: "user",
        content: "What are the new features in Dashboard v2?",
        actions: ["copy", "edit"],
      },
      {
        id: 2,
        type: "ai",
        content:
          "Dashboard v2 includes advanced analytics, real-time data fetching, and a more intuitive layout designed for better accessibility and data visualization.",
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      },
    ],
  },
  {
    id: "pj-2",
    title: "Marketing Assets",
    messages: [
      {
        id: 1,
        type: "user",
        content: "Do we have the final banners for the campaign?",
        actions: ["copy", "edit"],
      },
      {
        id: 2,
        type: "ai",
        content:
          "Yes, the design team has uploaded the final banners to the shared drive. I can help you review the dimensions if needed.",
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      },
    ],
  },
  {
    id: "pj-3",
    title: "Q1 Strategy",
    messages: [
      {
        id: 1,
        type: "user",
        content: "What is our primary goal for Q1?",
        actions: ["copy", "edit"],
      },
      {
        id: 2,
        type: "ai",
        content:
          "Our primary goal is to increase user retention by 15% through improved onboarding and personalized recommendation trails.",
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      },
    ],
  },
  {
    id: "mk-2",
    title: "Sustainable Fashion: Trends and Innovations",
    messages: [
      {
        id: 1,
        type: "user",
        content: "What are the latest innovations in sustainable fabrics?",
        actions: ["copy", "edit"],
      },
      {
        id: 2,
        type: "ai",
        content:
          "We're seeing great progress with mushroom leather, recycled ocean plastics, and bio-engineered silk that mimics traditional textures without the environmental cost.",
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      },
    ],
  },
  {
    id: "fb-1",
    title: "Form Components",
    messages: [
      {
        id: 1,
        type: "user",
        content: "Is the new date picker component ready?",
        actions: ["copy", "edit"],
      },
      {
        id: 2,
        type: "ai",
        content:
          "The date picker is in the final testing phase. It now supports multi-range selection and custom holiday highlights.",
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      },
    ],
  },
  {
    id: "fb-2",
    title: "Landing Page Design",
    messages: [
      {
        id: 1,
        type: "user",
        content: "How is the hero section looking?",
        actions: ["copy", "edit"],
      },
      {
        id: 2,
        type: "ai",
        content:
          "The hero section looks great. We've implemented a subtle parallax effect and a clearer call-to-action button color for better conversion.",
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      },
    ],
  },
  {
    id: "fb-3",
    title: "API Documentation",
    messages: [
      {
        id: 1,
        type: "user",
        content: "When will the v3 documentation be live?",
        actions: ["copy", "edit"],
      },
      {
        id: 2,
        type: "ai",
        content:
          "V3 docs are scheduled to go live next Tuesday. We're just finishing up some interactive code examples for the new endpoints.",
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      },
    ],
  },
  {
    id: "fb-4",
    title: "Feedback Loop",
    messages: [
      {
        id: 1,
        type: "user",
        content: "Any interesting user feedback this week?",
        actions: ["copy", "edit"],
      },
      {
        id: 2,
        type: "ai",
        content:
          "Users are loving the new dark mode! One suggestion that kept popping up was adding a keyboard shortcut for quick-switching between projects.",
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      },
    ],
  },
  {
    id: "ta-2",
    title: "User Permissions",
    messages: [
      {
        id: 1,
        type: "user",
        content: "Can we simplify the admin role settings?",
        actions: ["copy", "edit"],
      },
      {
        id: 2,
        type: "ai",
        content:
          "The permissions system now supports role-based blueprints, which makes setting up new admin accounts much faster and less error-prone.",
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      },
    ],
  },
  {
    id: "ta-3",
    title: "Analytics Integration",
    messages: [
      {
        id: 1,
        type: "user",
        content: "Are the Mixpanel events tracking correctly?",
        actions: ["copy", "edit"],
      },
      {
        id: 2,
        type: "ai",
        content:
          "Yes, the data flow is healthy. We're seeing real-time event ingestion for all major user actions in the dashboard.",
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      },
    ],
  },
];

export const SEARCH_FALLBACK_TODAY = [
  "Getting Started Conversation",
  "AI Inspirations",
  "Analytics Report",
];

export const SEARCH_FALLBACK_YESTERDAY = [
  "Getting Started Conversation",
  "AI Inspirations",
  "Analytics Report",
];
