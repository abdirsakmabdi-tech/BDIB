export type Member = {
  slug: string;
  name: string;
  role: string;
  src: string;
  phone: string;
  fax: string;
  email: string;
  detail: string;
  languages: string;
  degrees: string[];
  /** Full biography paragraphs for the profile page. */
  bio?: string[];
  /** LinkedIn profile URL — leave empty until the official URL is available. */
  linkedin?: string;
  /** When true, homepage/team cards show the photo instead of the placeholder. */
  photoReady?: boolean;
};

export const boardMembers: Member[] = [];

export const executiveMembers: Member[] = [
  {
    slug: "khadar-ugaas-abdi",
    name: "Dr. Khadar Ugaas Abdi",
    role: "President",
    src: "/team/khadar-ugaas-abdi.jpg",
    phone: "",
    fax: "",
    email: "",
    detail:
      "President of the Puntland Development & Investment Bank (PDIB).",
    languages: "",
    degrees: [],
    photoReady: true,
    linkedin: "https://www.linkedin.com/in/drkhadar-abdi/",
    bio: [
      "Khadar Abdi is a distinguished banking and financial services executive with more than 26 years of international experience across Europe, the Middle East and Africa. Throughout his career, he has held senior management and leadership positions at some of the world's leading financial institutions, including Barclays Bank in London, First Abu Dhabi Bank in the United Arab Emirates, Bank of Kigali in Rwanda and Nordea Bank in Denmark.",
      "He brings extensive expertise across investment banking, private banking, corporate and institutional banking, asset management, private equity, risk management and financial crime prevention. His professional experience also encompasses anti-money laundering and counter-terrorist financing (AML/CTF), sanctions compliance, regulatory affairs, anti-bribery and corruption, and financial crime risk management.",
      "Prior to his appointment at PDIB, Khadar served as Director of AML/CTF & Sanctions at Nordea Bank in Copenhagen, Denmark, where he provided senior oversight of financial crime prevention, regulatory compliance and risk management. Previously, he served as Executive Director of Private Banking at First Abu Dhabi Bank, managing high-net-worth client relationships and investment portfolios. Earlier in his career, he held senior corporate banking responsibilities and began his international banking career at Barclays Wealth Management in London.",
      "In addition to his international banking career, Khadar served as Director General of the State Bank of Puntland, contributing to the development and strengthening of Puntland's central banking functions and financial sector institutions.",
      "As President of PDIB, Khadar provides strategic leadership focused on strengthening the financial sector, mobilising investment, expanding access to finance and supporting private-sector development. He is committed to positioning PDIB as a leading institution for sustainable investment and economic transformation in Puntland and Somalia.",
      "Drawing on his extensive international experience and deep understanding of financial markets, institutional development and investment, he is committed to connecting global capital with local opportunities and advancing inclusive, resilient and sustainable economic development.",
    ],
  },
];

export const allMembers = [...boardMembers, ...executiveMembers];

export function getMember(slug: string) {
  return allMembers.find((member) => member.slug === slug);
}
