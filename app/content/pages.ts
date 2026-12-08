export type PageContent = {
  eyebrow: string;
  title: string;
  description: string;
  paragraphs: string[];
};

export type PageSlug = "home" | "about" | "services" | "journal" | "contact";

export const pageContent = {
  home: {
    eyebrow: "Independent creative studio",
    title: "Make room for good ideas.",
    description:
      "We help thoughtful people turn early ideas into clear, memorable experiences.",
    paragraphs: [],
  },
  about: {
    eyebrow: "A little about us",
    title: "Good work starts with good questions.",
    description:
      "Fieldwork is a small, independent studio for people building something meaningful.",
    paragraphs: [
      "We bring strategy, design, and a healthy dose of curiosity to every project. The best results come from listening first, finding the heart of an idea, and giving it room to grow.",
      "We believe good work should feel clear, considered, and unmistakably yours. This is sample copy, ready to be replaced with your own story.",
    ],
  },
  services: {
    eyebrow: "What we do",
    title: "From the first sketch to the final details.",
    description:
      "A flexible set of creative services to help your next idea find its shape.",
    paragraphs: [
      "Brand foundations — clarify your story, audience, and direction.",
      "Digital experiences — plan and design welcoming, useful websites.",
      "Creative partnership — get thoughtful support as your work evolves.",
    ],
  },
  journal: {
    eyebrow: "Notes from the studio",
    title: "Ideas, notes, and works in progress.",
    description:
      "A place for sharing what we are learning, noticing, and making along the way.",
    paragraphs: [
      "The value of starting with a better question.",
      "Small details that make a website feel more human.",
      "A few notes on making space for the next idea.",
    ],
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Have something in mind?",
    description:
      "Tell us a little about what you are working on. We would love to hear where you want to take it.",
    paragraphs: [
      "Share an idea, ask a question, or simply say hello. We will be in touch soon.",
    ],
  },
} satisfies Record<PageSlug, PageContent>;
