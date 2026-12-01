export type ProjectCategory = "AI / Machine Learning" | "Software Development";

export type Project = {
  id: string;
  title: string;
  originalTitle?: string;
  categories: ProjectCategory[];
  role?: string;
  description: string;
  problem: string;
  contribution?: string;
  status?: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  preview?: "marketlens" | "translation" | "telco";
  image?: { src: string; alt: string };
  video?: { src: string; poster: string; duration: string };
};

export const projects: Project[] = [
  {
    id: "marketlens",
    title: "MarketLens",
    categories: ["Software Development"],
    description:
      "Explore market insights, save assets, and compare research context with supporting evidence and sources. The demo covers the Profile, Discovery, My Assets, and Comparison workflows.",
    problem:
      "Review research context across multiple assets with traceable evidence and sources.",
    tech: [],
    preview: "marketlens",
    video: {
      src: "/videos/marketlens.mp4",
      poster: "/images/projects/marketlens-poster.jpg",
      duration: "02:19",
    },
  },
  {
    id: "velapal",
    title: "VelaPal",
    role: "Frontend & AI Engineer",
    categories: ["AI / Machine Learning", "Software Development"],
    description:
      "An AI-powered FinTech platform helping buyers and sellers resolve transaction disputes through evidence analysis, inconsistency detection, and human-in-the-loop decisions.",
    problem:
      "Support fair transaction dispute resolution with evidence analysis and human oversight.",
    tech: [],
    liveUrl: "https://vela-pal-fe.vercel.app/",
    image: {
      src: "/images/projects/velapal-screenshot.png",
      alt: "VelaPal live landing page introducing its purchase and dispute resolution workspace.",
    },
  },
  {
    id: "sakala-mrv",
    title: "Sakala MRV",
    role: "Software Developer",
    categories: ["Software Development"],
    description:
      "A Monitoring, Reporting, and Verification platform for environmental data management and reporting. Contributed to backend development, database migrations, Docker-based services, and background workers.",
    problem:
      "Support environmental data management and reporting workflows.",
    contribution:
      "Backend development, database migrations, Docker-based services, and background worker processes.",
    tech: ["Docker"],
    image: {
      src: "/images/projects/sakala-complaint-dashboard.png",
      alt: "Sakala MRV complaints dashboard showing environmental project reports and their review statuses.",
    },
  },
  {
    id: "translatebydeff",
    title: "TranslateByDeff",
    originalTitle: "TranslateMachineByDeff",
    categories: ["AI / Machine Learning"],
    description:
      "Indonesian-to-English translation using LSTMCell to learn sequential language patterns and generate translations.",
    problem:
      "Translate Indonesian text into English using neural machine translation.",
    tech: ["Python", "PyTorch", "LSTMCell", "NLP", "Streamlit"],
    liveUrl: "https://translatebydeff-ds8dbhgu3mfq8mnlpawqqg.streamlit.app/",
    preview: "translation",
  },
  {
    id: "telco-churn",
    title: "Telco Churn",
    originalTitle: "TelcoSense",
    categories: ["AI / Machine Learning"],
    description:
      "Telecom plan recommendations based on customer spending and usage patterns, powered by a RandomForestClassifier model.",
    problem:
      "Identify telecom plans that match customer spending and usage patterns.",
    tech: ["Python", "Scikit-learn", "Random Forest", "Pandas", "Streamlit"],
    liveUrl: "https://telco-churn-costumer-dbkebtgwge3x4tsqdxemxn.streamlit.app/",
    preview: "telco",
  },
];
