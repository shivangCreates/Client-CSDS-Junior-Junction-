export type SchoolProgramSchedule = 'school' | 'daycare' | 'evening';
export type GalleryCategory = 'Classroom' | 'Events' | 'Celebrations' | 'Annual Day';

export interface SchoolPagesContent {
  _todo: string;
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    storyTitle: string;
    story: string[];
    vision: string;
    mission: string;
    message: {
      label: string;
      quote: string;
      name: string;
      role: string;
    };
    philosophy: Array<{ title: string; description: string; icon: string; image: string; alt: string }>;
    affiliation: { title: string; description: string };
  };
  programs: {
    eyebrow: string;
    title: string;
    intro: string;
    items: Array<{
      id: string;
      name: string;
      age?: string;
      schedule: SchoolProgramSchedule;
      intro: string;
      highlights: string[];
      activities: string[];
      icon: string;
      theme: string;
    }>;
    skills: Array<{ title: string; description: string; icon: string }>;
  };
  facilities: {
    eyebrow: string;
    title: string;
    intro: string;
    items: Array<{
      title: string;
      description: string;
      icon: string;
      image: string;
      alt: string;
      theme: string;
    }>;
  };
  gallery: {
    eyebrow: string;
    title: string;
    intro: string;
    categories: string[];
    items: Array<{
      id: string;
      image: string;
      alt: string;
      caption: string;
      category: GalleryCategory;
    }>;
  };
  events: {
    eyebrow: string;
    title: string;
    intro: string;
    items: Array<{
      date: string;
      status: 'upcoming' | 'past';
      title: string;
      description: string;
      category: string;
      icon: string;
    }>;
  };
  admissions: {
    eyebrow: string;
    title: string;
    intro: string;
    steps: Array<{ title: string; description: string; icon: string }>;
    feeNote: string;
    documents: string[];
    ageNote: string;
    privacyNote: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    visitNote: string;
    formNote: string;
  };
}
