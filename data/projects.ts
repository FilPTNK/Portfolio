export type Project = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  image: { src: string; alt: string };
  /** Leave "" until you have the link: the button then shows "coming soon". */
  code: string;
  /** Leave the field out entirely for projects that should have no Live button. */
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "ai-medical-assistant",
    title: "AI Medical Assistant",
    summary:
      "Built a retrieval-augmented generation (RAG) application for a physician to look up medical information, draft clinical notes, and review diagnostic suggestions.",
    stack: ["React", "FastAPI", "Chroma", "BM25", "multilingual-e5", "DeepSeek"],
    image: {
      src: "/shots/fil-home.png",
      alt: "The Fil home screen, in Vietnamese, with illustrated cards for cardiology, otolaryngology, pulmonology and neurology",
    },
    code: "https://github.com/FilPTNK/Medical-AI-Assistant",
    live: "https://fil-medical-assistant.vercel.app",
  },
  {
    slug: "globally",
    title: "Globally",
    summary:
      "A web app for learning new scripts, currently Chinese and Korean. It checks each handwritten Chinese stroke for shape, direction and order, teaches Hangul from single letters to first words, and works offline.",
    stack: ["React", "TypeScript", "Vite", "Supabase", "Hanzi Writer", "PWA"],
    image: {
      src: "/shots/globally.png",
      alt: "The Korean home screen, with the first Hangul unit, a daily goal and a list of lessons",
    },
    code: "https://github.com/FilPTNK/chineseLearningApp",
  },
];
