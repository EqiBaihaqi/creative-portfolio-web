export interface HeroCallout {
  id: string;
  label: string;
  caption: string;
  /** Desktop positioning classes for the callout */
  positionClass: string;
  /** Direction the curved arrow points */
  arrowDirection: "right" | "left";
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ContactSocialHighlight {
  platform: string;
  handle: string;
  href: string;
  description: string;
}

export interface ContactLinkItem {
  label: string;
  displayValue: string;
  href: string;
}

export interface ContactData {
  eyebrow: string;
  heading: string;
  subheading: string;
  location: string;
  phone?: string;
  phoneHref?: string;
  email: string;
  highlightedSocials: ContactSocialHighlight[];
  professionalLinks: ContactLinkItem[];
}

export interface ProfileData {
  monogram: string;
  name: string;
  role: string;
  location: string;
  intro: string;
  /**
   * Place your portrait image in `public/images/portrait.jpg` (or `.png`/`.webp`)
   * and set `portraitUrl: "/images/portrait.jpg"`.
   * Leave undefined to display the studio placeholder frame.
   */
  portraitUrl?: "/images/me.png";
  portraitAlt: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  navLinks: NavLinkItem[];
  callouts: HeroCallout[];
  contact: ContactData;
}

export const profileData: ProfileData = {
  monogram: "aab",
  name: "Baihaqi",
  role: "Dancer, Performer, Content Creator, Talent",
  location: "Jakarta",
  intro:
    "I bring ideas to life through movement, performance, and visual storytelling — creating dance films, engaging digital content, and commercial campaigns across stage and camera.",
  portraitUrl: "/images/me.png",
  portraitAlt: "Portrait of the creative director and dancer",
  primaryCta: {
    label: "View work",
    href: "#highlights",
  },
  secondaryCta: {
    label: "Get in touch",
    href: "#contact",
  },
  navLinks: [
    { label: "Highlights", href: "#highlights" },
    { label: "Performances", href: "#work" },
    { label: "Dance Content", href: "#dance-on-camera" },
    { label: "Talent", href: "#commercial-campaigns" },
  ],
  callouts: [
    {
      id: "eyes",
      label: "Vision",
      caption: "I feel the rhythm before I move",
      positionClass: "left-[6%] top-[24%] lg:left-[10%]",
      arrowDirection: "right",
    },
    {
      id: "head",
      label: "Craft",
      caption: "Every frame is intentional",
      positionClass: "right-[6%] top-[20%] lg:right-[10%]",
      arrowDirection: "left",
    },
    {
      id: "arm",
      label: "Movement",
      caption: "I reach past the frame",
      positionClass: "left-[4%] top-[52%] lg:left-[8%]",
      arrowDirection: "right",
    },
    {
      id: "heart",
      label: "Energy",
      caption: "I chase light, stage and camera",
      positionClass: "right-[5%] top-[56%] lg:right-[9%]",
      arrowDirection: "left",
    },
  ],
  contact: {
    eyebrow: "05 / Let's Connect",
    heading: "Let's create something energetic together.",
    subheading:
      "Open for live performances, brand campaigns, dance content, and creative collaborations.",
    location: "Jakarta, Indonesia",
    email: "baihaqi08.aa@gmail.com",
    highlightedSocials: [
      {
        platform: "Instagram",
        handle: "@alakbarz",
        href: "https://www.instagram.com/alakbarz/",
        description: "Reels, performances & behind-the-scenes",
      },
      {
        platform: "TikTok",
        handle: "@eqimonn",
        href: "https://www.tiktok.com/@eqimonn",
        description: "Dance content, grooves & short-form clips",
      },
    ],
    professionalLinks: [
      {
        label: "LinkedIn",
        displayValue: "linkedin.com/in/al-akbar",
        href: "https://www.linkedin.com/in/al-akbar/",
      },
      {
        label: "GitHub",
        displayValue: "github.com/EqiBaihaqi",
        href: "https://github.com/EqiBaihaqi",
      },
    ],
  },
};
