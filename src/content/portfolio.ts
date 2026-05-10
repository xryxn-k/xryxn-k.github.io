export const portfolio = {
  person: {
    name: "Aryan Kumar",
    location: "📍 Ghaziabad, Uttar Pradesh, India",
    email: "myinfo.aryank@gmail.com",
    phone: "+91 8448812213",
    links: {
      linkedin: "https://www.linkedin.com/in/xryxn-k",
      github: "https://github.com/xryxn-k",
    },
    headline: "Developer • AI Enthusiast • Builder",
    subheadline:
      "Crafting modern web experiences & AI-powered products — obsessed with pixel-perfect polish, real-world performance, and shipping things that matter.",
    roles: [
      "Full‑stack in progress",
      "Hackathon builder",
      "Computer Vision explorer",
      "Data + ML enthusiast",
    ],
  },
  education: [
    {
      title: "Ajay Kumar Garg Engineering College (AKGEC)",
      subtitle: "B.Tech — Computer Science & Engineering",
      meta: "2024 — Present • CGPA: 7.73",
      highlight: "Sem 1: 7.92 • Sem 2: 7.45",
      location: "Ghaziabad, UP",
    },
    {
      title: "Dayawati Dhanvatia Public School",
      subtitle: "Class XII — CBSE (PCM)",
      meta: "2024 • 83%",
      location: "Bijnor, UP",
    },
    {
      title: "Dayawati Dhanvatia Public School",
      subtitle: "Class X — CBSE",
      meta: "2022 • 79.8%",
      location: "Bijnor, UP",
    },
  ],
  skills: {
    categories: [
      {
        key: "languages",
        label: "Languages",
        items: [
          { name: "C", level: 70 },
          { name: "Python", level: 78 },
          { name: "JavaScript", level: 68 },
        ],
      },
      {
        key: "web",
        label: "Web Development",
        items: [
          { name: "HTML", level: 78 },
          { name: "CSS", level: 72 },
          { name: "JavaScript", level: 68 },
          { name: "React (learning)", level: 45 },
        ],
      },
      {
        key: "ml",
        label: "Data Science & ML",
        items: [
          { name: "NumPy", level: 70 },
          { name: "Pandas", level: 68 },
          { name: "Scikit‑learn", level: 60 },
          { name: "TensorFlow", level: 55 },
          { name: "Matplotlib", level: 62 },
        ],
      },
      {
        key: "tools",
        label: "Dev Tools",
        items: [
          { name: "Git", level: 66 },
          { name: "GitHub", level: 68 },
          { name: "Google Colab", level: 64 },
        ],
      },
    ],
    soft: [
      "Problem Solving",
      "Team Leadership",
      "Communication",
      "Adaptability",
      "Time Management",
    ],
  },
  projects: [
    {
      title: "Transit GPS System",
      period: "SIH 2025",
      tech: ["HTML", "CSS", "JavaScript", "Express.js"],
      summary:
        "Engineered a responsive public-transit tracking interface with real-time route visualization and commuter-first UX.",
      bullets: [
        "Designed an intuitive layout optimized for on-the-go commuters across all screen sizes.",
        "Prioritized accessibility, clarity, and sub-second interaction feedback.",
      ],
      badges: ["Featured", "Hackathon"],
    },
    {
      title: "Typing Speed Test",
      period: "Academic",
      tech: ["Python", "Tkinter"],
      summary:
        "Desktop application measuring WPM and accuracy in real time — currently being re-architected as a full‑stack web app.",
      bullets: [
        "Live WPM + accuracy metrics with historical results tracking.",
        "Migration roadmap: modern React UI → backend persistence → user auth.",
      ],
      badges: ["In Progress"],
    },
    {
      title: "Netra — Vision Assistance",
      period: "Ideation",
      tech: ["AI", "Computer Vision"],
      summary:
        "AI-powered assistive system translating visual environments into audio feedback for the visually impaired.",
      bullets: [
        "Vision-to-audio pipeline for real-time scene understanding.",
        "Architected for usability, low latency, and edge-device deployment.",
      ],
      badges: ["AI", "Impact"],
    },
    {
      title: "Aarogyini — Healthcare Platform",
      period: "Ideation",
      tech: ["AI", "Data Analytics"],
      summary:
        "Privacy-first AI platform for women's healthcare tracking, trend analysis, and personalized wellness insights.",
      bullets: [
        "Proposed analytics layer surfacing long-term health trends.",
        "Designed for data sovereignty and clinical-grade clarity.",
      ],
      badges: ["AI", "Healthcare"],
    },
  ],
  certifications: [
    {
      title: "Python Programming Internship",
      org: "Ajay Kumar Garg Engineering College",
      meta: "AKGEC • Jul — Aug 2025",
      summary:
        "Intensive 30-day programme covering Python fundamentals, data structures, and hands-on implementation.",
    },
  ],
  achievements: [
    "Smart India Hackathon (SIH) 2025 — contributed to GPS tracking solution as core team member.",
    "National Coding League 2024 (Season 2) — qualified for regional round.",
    "HackWithMAIT 6.0 — participant & team lead during ideation phase.",
    "Bennovate 4.0 — pitched innovative technical solutions to industry panel.",
    "Web Dev Workshop — completed advanced hands-on training at CSE, AKGEC.",
  ],
  leadership: [
    {
      title: "Team Lead — HackWithMAIT 6.0",
      summary:
        "Directed team strategy, delegated tasks, and coordinated end-to-end project delivery during a 24-hour hackathon sprint.",
    },
    {
      title: "Team Lead — Kaizen (Technical Event)",
      summary:
        "Managed event logistics, participant coordination, and real-time troubleshooting across multiple rounds.",
    },
  ],
} as const;
