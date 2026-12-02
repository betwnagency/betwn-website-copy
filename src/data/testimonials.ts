// Testimonials for the three rotating cards in "What our clients say".
// Add as many as you like: the cards cycle through this list with a soft blur fade.
// logo: "kearney" shows the KEARNEY wordmark; otherwise give an image path (white logo on transparent).
export type Testimonial = { quote: string; name: string; role: string; logo: string };
export const testimonials: Testimonial[] = [
  {
    quote: "We need this to be clean and must be very component-driven, because it's simply faster to build that way. For us specifically, it's not the brand, animations, or fancy visuals that sell",
    name: "Chloe Finley", role: "Senior Product Manager @Qmin", logo: "kearney",
  },
  {
    quote: "We need this to be clean and must be very component-driven, because it's simply faster to build that way. For us specifically, it's not the brand, animations, or fancy visuals that sell",
    name: "Chloe Finley", role: "Senior Product Manager @Qmin", logo: "/images/testimonial-logo.png",
  },
];
