export interface SiteConfig {
  schoolName: string;
  phoneNumber: string;
  phoneDisplay: string;
  whatsappNumber: string;
  email: string;
  address: string;
  timings: {
    school: string;
    daycare: string;
  };
  socialLinks: {
    facebook: string;
    instagram: string;
    youtube: string;
    googleMaps: string;
  };
  programs: string[];
}
