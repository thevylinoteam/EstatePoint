// Fictional data for demo purposes only.

type HeroImageSource = {
  src: string;
  width: number;
  height: number;
};

type HeroContent = {
  label: string;
  headlineLines: string[];
  subtext: string;
  primaryCta: { label: string; to: string };
  image: {
    alt: string;
    desktop: HeroImageSource;
    mobile: HeroImageSource;
  };
};

export const hero: HeroContent = {
  label: "ESTATEPOINT / FLORIDA GULF COAST · DEMO",
  headlineLines: ["Find your place.", "Make it yours."],
  subtext:
    "Explore coastal homes, city residences and family houses. Discover listings, calculate a mortgage and request a sample viewing.",
  primaryCta: { label: "Explore properties", to: "/properties" },
  image: {
    alt: "Bright beach home living room with floor-to-ceiling windows and ocean views",
    desktop: { src: "/images/hero-desktop.jpg", width: 1920, height: 1088 },
    mobile: { src: "/images/hero-mobile.jpg", width: 1024, height: 1824 },
  },
};
