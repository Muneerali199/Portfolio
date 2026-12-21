// Questions people and AI search engines ask about Muneer Ali.
// Shown on the About page and used in FAQPage structured data.

export const faqs = [
  {
    q: "Who is Muneer Ali?",
    a: "Muneer Ali (GitHub: Muneerali199, Instagram: @muneer.exec) is an AI and full-stack developer and content creator from Delhi, India. He builds AI-first web applications and shares his tech journey with 17,500+ followers on Instagram.",
  },
  {
    q: "What does Muneer Ali work on?",
    a: "Muneer Ali builds AI-powered products such as Draftdeckai (an open source AI document platform), RakshakAI (an AI security scanner), Aetherius (a decentralized AI cloud) and full-stack web apps using Next.js, React, TypeScript, Python, TensorFlow and PyTorch.",
  },
  {
    q: "How many followers does Muneer Ali have on Instagram?",
    a: "Muneer Ali (@muneer.exec) is a content creator with 17.5K+ real followers on Instagram. He posts about AI, coding, technology and his journey as a creator.",
  },
  {
    q: "How many repositories and followers does Muneer Ali have on GitHub?",
    a: "Muneerali199 has 283 public repositories (131 original and 152 forks) and 93 followers, with 226 stars across his repositories, as of December 2026.",
  },
  {
    q: "Where is Muneer Ali based and where does he contribute?",
    a: "Muneer Ali is based in Delhi, India. He is an open source contributor at Google DeepMind, NVIDIA and AOSSIE.",
  },
  {
    q: "How can I contact Muneer Ali for work or collaboration?",
    a: "Contact Muneer Ali through the form at muneerali.com/contact, on Instagram @muneer.exec, or on GitHub at github.com/Muneerali199.",
  },
];

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};
