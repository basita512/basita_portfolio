export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://basita-tashfeen.vercel.app";

export const PERSON = {
  name: "Basita Tashfeen",
  jobTitle: "Software Engineer",
  location: "Hyderabad, India",
  email: "mail2basita@gmail.com",
  headline:
    "Software engineer in Hyderabad, India, who builds agentic AI systems, real-time voice products, and full-stack web applications.",
  summary:
    "Basita Tashfeen ships production AI agents, voice intelligence pipelines, and full-stack products with Python, FastAPI, LangGraph, MCP, RAG, and Next.js.",
  knowsAbout: [
    "Agentic AI",
    "Generative AI",
    "LangGraph",
    "LangChain",
    "Model Context Protocol",
    "Retrieval-augmented generation",
    "Voice AI",
    "FastAPI",
    "Next.js",
    "React",
    "Python",
  ],
  sameAs: [
    "https://github.com/basita512",
    "https://www.linkedin.com/in/basita512",
    "https://x.com/justAnotherDevv",
  ],
} as const;

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PERSON.name,
      givenName: "Basita",
      familyName: "Tashfeen",
      jobTitle: PERSON.jobTitle,
      description: PERSON.headline,
      url: SITE_URL,
      image: `${SITE_URL}/self/me.jpg`,
      email: `mailto:${PERSON.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressCountry: "IN",
      },
      sameAs: PERSON.sameAs,
      knowsAbout: PERSON.knowsAbout,
      worksFor: {
        "@type": "Organization",
        name: "InvoiceComply",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: PERSON.name,
      description: PERSON.summary,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: `${PERSON.name} | Agentic AI and Full-Stack Engineer`,
      description: PERSON.summary,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#hero h1", "#hero h2", "#hero p"],
      },
    },
  ],
};
