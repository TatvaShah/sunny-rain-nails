import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Sunny Rain Nails",
  tagline: "A one person nail studio in Toronto and Markham, known for 3D textured nail art.",
  category: "Nail art studio",
  schemaType: "BeautySalon",
  area: "Toronto and Markham, ON",
  siteUrl: "https://sunny-rain-nails-ca.vercel.app",

  theme: {
    preset: "salon-chic",
  },

  hero: {
    eyebrow: "Nails in Toronto and Markham",
    headline: "3D textured nail art and artist choice sets",
    subhead: "Sunny Rain Nails is a one person nail studio serving Toronto and Markham, with detailed gel nail art, 3D textures and artist choice sets. Book through the booking page.",
    images: [
      { src: "/images/post-2.jpg", alt: "A hand with a neutral toned nail art set from Sunny Rain Nails", width: 1080, height: 1290 },
      { src: "/images/post-3.jpg", alt: "Hands with colourful nail art designs from Sunny Rain Nails", width: 1080, height: 1918 },
      { src: "/images/post-4.jpg", alt: "Nails with a green accent nail beside a green pendant necklace from Sunny Rain Nails", width: 1080, height: 1440 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "3D textured nail art",
    "Artist choice sets",
    "One person studio",
    "Toronto and Markham",
  ],

  about: {
    title: "Welcome to Sunny Rain Nails",
    body: [
      "Sunny Rain Nails is a one person nail studio in Toronto and Markham. The Instagram bio describes the work as details, showcase and taste. Posted sets include artist choice sets with 3D textures, seasonal Halloween and fall designs, and colour sets such as vibrant pink and a green accent.",
      "Captions are posted in English and Chinese. Book through the booking page. PMU and lash services are posted on the sister account @beauty_sunnyrain, as listed in the bio.",
    ],
    image: { src: "/images/post-3.jpg", alt: "Hands with colourful nail art designs from Sunny Rain Nails", width: 1080, height: 1918 },
  },

  menu: {
    label: "Services",
    title: "Nail services",
    variant: "list",
    showPrices: false,
    priceNote: "Services and pricing are listed on the booking page.",
    groups: [
      {
        title: "Nails",
        items: [
          { name: "Artist choice sets", description: "A November 17 post showed an artist choice set with 3D textures, including a shell butterfly." },
          { name: "Gel nail art", description: "Posted work includes Halloween and fall themed designs and colour sets." },
          { name: "3D textures", description: "Posted work includes textured and layered details." },
        ],
      },
    ],
    footnote: "One person studio in Toronto and Markham. Book through the booking page.",
  },

  gallery: {
    title: "Recent sets",
    items: [
      { src: "/images/post-2.jpg", width: 1080, height: 1290, alt: "A hand with a neutral toned nail art set from Sunny Rain Nails", caption: "A nail art set", href: "https://www.instagram.com/p/DfkgWsUCf8i/" },
      { src: "/images/post-3.jpg", width: 1080, height: 1918, alt: "Hands with colourful nail art designs from Sunny Rain Nails", caption: "A little bit of everything", href: "https://www.instagram.com/reel/DfiArjIpLOi/" },
      { src: "/images/post-4.jpg", width: 1080, height: 1440, alt: "Nails with a green accent nail beside a green pendant necklace from Sunny Rain Nails", caption: "A pop of green", href: "https://www.instagram.com/p/DfaQQTlEX6m/" },
      { src: "/images/post-5.jpg", width: 720, height: 1280, alt: "Hands with hand painted nail art from Sunny Rain Nails", caption: "Happy Halloween", href: "https://www.instagram.com/reel/DfL0I8Fx5Uq/" },
      { src: "/images/post-8.jpg", width: 720, height: 1280, alt: "Orange nails shown with a collage of pumpkin photos from Sunny Rain Nails", caption: "A pumpkin inspired shade", href: "https://www.instagram.com/reel/DfGNb02hwZk/" },
      { src: "/images/post-9.jpg", width: 1080, height: 1130, alt: "Nails with colourful star inspired art from Sunny Rain Nails", caption: "Shooting star", href: "https://www.instagram.com/p/DfJNlutkZzY/" },
      { src: "/images/post-10.jpg", width: 1080, height: 1112, alt: "Neon green lemon inspired nail art from Sunny Rain Nails", caption: "A lemonade inspired set", href: "https://www.instagram.com/p/DfFozQQEZfN/" },
      { src: "/images/post-12.jpg", width: 1080, height: 1260, alt: "A pastel nail set shown with a collage from Sunny Rain Nails", caption: "A pastel set", href: "https://www.instagram.com/p/DZeLC57kStZ/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "nail_sunnyrain",
    embeds: ["https://www.instagram.com/reel/Df2WVyZxpdq/", "https://www.instagram.com/reel/DfiArjIpLOi/", "https://www.instagram.com/reel/DfL0I8Fx5Uq/"],
  },

  order: {
    label: "How to book",
    title: "Book an appointment",
    intro: "Book through the booking page. Sunny Rain Nails is a one person studio serving Toronto and Markham.",
    headerCtaLabel: "Book now",
    dmMessage: "Hi Sunny Rain Nails! I would like to book.\nPreferred day:\nSet or design idea:",
    links: [
      { label: "Book now", href: "https://book.squareup.com/appointments/ghnkn9lme0zamz/location/LPH9EBG7AB55C" },
      { label: "Message on Instagram", href: "https://ig.me/m/nail_sunnyrain" },
    ],
    note: "One person studio in Toronto and Markham.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Use the booking page linked in the Instagram bio." },
    { q: "Where do you work?", a: "The bio lists Toronto and Markham, and says it is a one person studio." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto and Markham, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/nail_sunnyrain/" },
    ],
  },

  seo: {
    title: "Sunny Rain Nails | 3D nail art in Toronto and Markham",
    description: "One person nail studio in Toronto and Markham with 3D textured nail art and artist choice sets. Book online.",
    keywords: ["Sunny Rain Nails", "Toronto nail art", "Markham nails", "3D nail art"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
