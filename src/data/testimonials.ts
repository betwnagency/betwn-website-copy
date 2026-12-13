// Client testimonials. Quotes are the clients' own words from their verified
// Clutch reviews (https://clutch.co/profile/betwn-studios), with typos tidied.
// Don't add a quote here that a client didn't actually say.
//
// logo: path to the client's logo (shown white). Leave it empty to show `company` as text.
// icon: true when the logo is an icon only, so the company name is shown beside it.
export type Testimonial = { quote: string; name: string; role: string; company: string; logo?: string; icon?: boolean };

// Clutch rating, shown across the site. Update when the profile changes.
export const CLUTCH = { rating: "4.9", reviews: 13, url: "https://clutch.co/profile/betwn-studios" };

export const testimonials: Testimonial[] = [
  {
    quote: "The product now looks amazing and has all the features users requested. The marketing site now looks stunning. The quality of the designs is some of the best I've seen in the market.",
    name: "Joao Coutinho", role: "Co-Founder, Sourcify AI", company: "Sourcify", logo: "/images/logos/icon-sourcify.webp", icon: true,
  },
  {
    quote: "We never felt like it was an inconvenience to request adjustments or make slight pivots in direction. They respond quickly and execute to a high standard to ensure we're completely satisfied with the final delivery.",
    name: "Executive", role: "The Market Lens", company: "The Market Lens",
  },
  {
    quote: "What impressed me most was the outstanding balance of price and performance, paired with the high quality of the delivered work. The results exceeded expectations while remaining cost-efficient.",
    name: "Jonathan Nägele", role: "CEO, JLN Consulting (CloseAI)", company: "CloseAI", logo: "/images/logos/closeai.webp",
  },
  {
    quote: "The best thing about them was the flexibility, but also good feedback and push back when they felt the choices we were making were not in the best interest. They showed that they cared about the project.",
    name: "Syed Mujtaba", role: "Co-Founder, Xynth Finance", company: "Xynth Finance",
  },
  {
    quote: "Not only did they meet every deadline without compromising on quality, but they also went above and beyond, delivering more than what was initially scoped.",
    name: "Anirudh Murali", role: "CEO, Economize", company: "Economize", logo: "/images/logos/economize.webp",
  },
  {
    quote: "The conversion of the ads has improved compared to the previous landing pages. Change requests, minor errors on the page, or further adjustments were always corrected quickly and on the same day.",
    name: "Adrian Schick", role: "Marketing, Yunilabs", company: "Yunilabs", logo: "/images/logos/yunilabs.webp",
  },
  {
    quote: "They were inventive with their designs. I didn't give them much to go off of, and they figured out a design and brand on their own.",
    name: "Scot Lawrie", role: "Co-Founder & CTO, TitleCat", company: "TitleCat", logo: "/images/logos/titlecat.webp",
  },
  {
    quote: "The team's dedication and meticulous attention to detail ensured a seamless, high-quality launch on a tight timeline.",
    name: "Gyandeep Goswami", role: "Co-Founder, JMD Engineerings", company: "JMD Engineerings",
  },
];

// The large featured testimonial beside the stats. The first approved entry is shown,
// with its own stats in the right-hand column.
export type Featured = Testimonial & { image?: string; project?: string; stats?: [string, string][]; approved: boolean };
export const featured: Featured[] = [
  {
    quote: "We needed one team to own both the website and the product, and Betwn did exactly that. Our marketing site now explains Lapy in seconds, and the product feels like the same brand. Enterprise buyers notice the difference in the very first demo.",
    name: "Geoffroy d'Halluin", role: "Chief Executive Officer, Lapy", company: "Lapy", logo: "/images/logos/lapy.svg",
    image: "/images/testimonials/geoffroy-lapy.webp",
    stats: [["30+", "Website pages shipped"], ["100%", "Product screens on one design system"], ["6 weeks", "From kickoff to handoff"]],
    approved: true,
  },
  {
    quote: "We never felt like it was an inconvenience to request adjustments or make slight pivots in direction. They respond quickly and execute to a high standard to ensure we're completely satisfied with the final delivery. We now have a fully functional website platform with authentication, onboarding flow, intuitive design, CMS system, and simple navigation.",
    name: "Executive", role: "The Market Lens", company: "The Market Lens",
    project: "A members' platform for a trading education company: wireframes, Figma design and a Framer build with sign-in, onboarding and a CMS.", approved: true,
  },
];
export const featuredLive = featured.find((f) => f.approved)!;
