export interface HomeContent {
  _todo: string;
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  centreHead: {
    eyebrow: string;
    title: string;
    intro: string;
    name: string;
    role: string;
    image: string;
  };
  programs: Array<{
    name: string;
    age?: string;
    description: string;
    theme: string;
    image: string;
    imageAlt: string;
    imageFit: 'contain' | 'cover';
  }>;
  features: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  timeline: Array<{
    time: string;
    title: string;
    description: string;
    icon: string;
  }>;
  gallery: Array<{
    image: string;
    alt: string;
    label: string;
    width: number;
    height: number;
  }>;
  testimonials: Array<{
    quote: string;
    name: string;
    relation: string;
    initials: string;
  }>;
  events: Array<{
    date: string;
    month: string;
    title: string;
    description: string;
    icon: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  finalCta: {
    title: string;
    description: string;
    buttonLabel: string;
  };
}
