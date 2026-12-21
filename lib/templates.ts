export interface Template {
  id: string
  name: string
  description: string
  demoUrl: string
  image: string
  category: string
  isPremium?: boolean
}

export const templates: Template[] = [
  {
    id: "royal-entrance",
    name: "A Royal Entrance",
    description: "Majestic and elegant design for a truly grand and unforgettable celebration.",
    demoUrl: "https://ali-mayada.digitivaa.com/",
    image: "/a-royal-entrance.mp4",
    category: "Weddings",
    isPremium: true,
  },
  {
    id: "lamis",
    name: "Petals & Promises",
    description: "A romantic and timeless design featuring soft floral accents and elegant serif typography.",
    demoUrl: "https://abdelrahmaan-lamis.digitivaa.com",
    image: "/petals-and-promises.mp4",
    category: "Weddings",
  },
  {
    id: "golden-gala",
    name: "Warm Embrace",
    description: "Opulent gold accents and dark themes for a truly prestigious event.",
    demoUrl: "https://mahmoud-rahma.digitivaa.com/",
    image: "/warm-embrace.mp4",
    category: "Weddings",
  },
  {
    id: "green-essence",
    name: "Green Essence",
    description: "Bold colors and playful elements for a celebration that's full of life.",
    demoUrl: "https://muhammad-aya.digitivaa.com/",
    image: "/green-essence.mp4",
    category: "Weddings",
  },
  {
    id: "ivory-romance",
    name: "Ivory Romance",
    description: "Bold colors and playful elements for a celebration that's full of life.",
    demoUrl: "https://mahmoud-farah.digitivaa.com/",
    image: "/ivory-romance.mp4",
    category: "Weddings",
  },
  {
    id: "sealed-with-love",
    name: "Sealed with Love",
    description: "A wax-sealed envelope opens to a cinematic photo cover, with a countdown, day details and dress code.",
    demoUrl: "https://mahmoud-yara.digitivaa.com",
    image: "/sealed-with-love.mp4",
    category: "Weddings",
  },
  {
    id: "andalusian-palace",
    name: "Andalusian Palace",
    description: "Hand-illustrated palace arches and ornate tilework in soft rose and gold.",
    demoUrl: "https://omar-mariam.digitivaa.com",
    image: "/andalusian-palace.mp4",
    category: "Weddings",
  },
  {
    id: "pearl-and-silk",
    name: "Pearl & Silk",
    description: "Embossed ivory florals, a silk bow and mother-of-pearl textures for a soft, luxurious feel.",
    demoUrl: "https://awad-nouran.digitivaa.com",
    image: "/pearl-and-silk.mp4",
    category: "Weddings",
  },
  {
    id: "olive-whisper",
    name: "Olive Whisper",
    description: "A calm, minimal design in cream and olive with flowing script and photo moments.",
    demoUrl: "https://nermen-mohamed.digitivaa.com",
    image: "/olive-whisper.mp4",
    category: "Weddings",
  },
  {
    id: "burgundy-lace",
    name: "Burgundy Lace",
    description: "Blush and deep burgundy with delicate lace edges and fine line illustrations.",
    demoUrl: "https://wael-mai.digitivaa.com",
    image: "/burgundy-lace.mp4",
    category: "Katb Ketab",
  },
  {
    id: "neon-disco-night",
    name: "Neon Disco Night",
    description: "Glowing neon pink and disco sparkle for a bachelorette or party night.",
    demoUrl: "https://sarahs-bachelorette.digitivaa.com",
    image: "/neon-disco-night.mp4",
    category: "Parties",
  },
]
