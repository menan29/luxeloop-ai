export type OutfitGender = "women" | "men" | "unisex";

export interface Outfit {
  id: number;
  slug: string;
  name: string;
  gender: OutfitGender;
  category: string;
  designer: string;
  color: string;
  color_palette: string;
  fabric: string;
  mood: string;
  occasions: string[];
  daily_rate: number;
  image: string;
}

export const CATALOG: Outfit[] = [
  {
    "id": 1,
    "slug": "aabha-coral-pink-pre-draped-sari-gown",
    "name": "Aabha Coral Pink Silk Sari",
    "gender": "women",
    "category": "Silk Sari",
    "designer": "Maison Arjun",
    "color": "Coral Pink",
    "color_palette": "coral-pink",
    "fabric": "Chanderi Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "mehendi",
      "festive"
    ],
    "daily_rate": 1850,
    "image": "/images/outfits/aabha-coral-pink-pre-draped-sari-gown.jpg"
  },
  {
    "id": 2,
    "slug": "aabha-lavender-achkan",
    "name": "Aabha Lavender Sherwani",
    "gender": "men",
    "category": "Sherwani",
    "designer": "Ruhani Atelier",
    "color": "Lavender",
    "color_palette": "lavender",
    "fabric": "Raw Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "sangeet",
      "festive"
    ],
    "daily_rate": 2550,
    "image": "/images/outfits/aabha-lavender-achkan.jpg"
  },
  {
    "id": 3,
    "slug": "aarohi-antique-gold-sculpted-midi-dress",
    "name": "Aarohi Antique Gold Cocktail Dress",
    "gender": "women",
    "category": "Cocktail Dress",
    "designer": "Maison Arjun",
    "color": "Antique Gold",
    "color_palette": "antique-gold",
    "fabric": "Crepe Satin",
    "mood": "romantic",
    "occasions": [
      "cocktail",
      "birthday",
      "engagement"
    ],
    "daily_rate": 1950,
    "image": "/images/outfits/aarohi-antique-gold-sculpted-midi-dress.jpg"
  },
  {
    "id": 4,
    "slug": "aarohi-champagne-gown",
    "name": "Aarohi Champagne Evening Gown",
    "gender": "women",
    "category": "Evening Gown",
    "designer": "Ruhani Atelier",
    "color": "Champagne",
    "color_palette": "champagne",
    "fabric": "Satin",
    "mood": "gala-ready",
    "occasions": [
      "black-tie",
      "gala",
      "reception"
    ],
    "daily_rate": 2800,
    "image": "/images/outfits/aarohi-champagne-gown.jpg"
  },
  {
    "id": 5,
    "slug": "aks-burgundy-cocktail-dress",
    "name": "Aks Burgundy Cocktail Dress",
    "gender": "women",
    "category": "Cocktail Dress",
    "designer": "Maison Arjun",
    "color": "Burgundy",
    "color_palette": "burgundy",
    "fabric": "Crepe Satin",
    "mood": "romantic",
    "occasions": [
      "cocktail",
      "birthday",
      "engagement"
    ],
    "daily_rate": 1650,
    "image": "/images/outfits/aks-burgundy-cocktail-dress.jpg"
  },
  {
    "id": 6,
    "slug": "aks-burnt-orange-structured-blazer",
    "name": "Aks Burnt Orange Structured Blazer",
    "gender": "men",
    "category": "Structured Blazer",
    "designer": "Ruhani Atelier",
    "color": "Burnt Orange",
    "color_palette": "burnt-orange",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "formal",
      "cocktail",
      "work-event"
    ],
    "daily_rate": 1650,
    "image": "/images/outfits/aks-burnt-orange-structured-blazer.jpg"
  },
  {
    "id": 7,
    "slug": "ayan-cobalt-blue-cocktail-dress",
    "name": "Ayan Cobalt Cocktail Dress",
    "gender": "women",
    "category": "Cocktail Dress",
    "designer": "Maison Arjun",
    "color": "Cobalt",
    "color_palette": "cobalt-blue",
    "fabric": "Crepe Satin",
    "mood": "romantic",
    "occasions": [
      "cocktail",
      "birthday",
      "engagement"
    ],
    "daily_rate": 1950,
    "image": "/images/outfits/ayan-cobalt-blue-cocktail-dress.jpg"
  },
  {
    "id": 8,
    "slug": "ayan-cobalt-blue-formal-three-piece",
    "name": "Ayan Cobalt Formal Three-Piece",
    "gender": "men",
    "category": "Formal Three-Piece",
    "designer": "Ruhani Atelier",
    "color": "Cobalt",
    "color_palette": "cobalt-blue",
    "fabric": "Italian Wool",
    "mood": "old-money",
    "occasions": [
      "formal",
      "black-tie",
      "gala"
    ],
    "daily_rate": 2750,
    "image": "/images/outfits/ayan-cobalt-blue-formal-three-piece.jpg"
  },
  {
    "id": 9,
    "slug": "ayan-crisp-white-silver-tailored-suit",
    "name": "Ayan Crisp White Tailored Suit",
    "gender": "women",
    "category": "Tailored Suit",
    "designer": "Maison Arjun",
    "color": "Crisp White",
    "color_palette": "crisp-white-silver",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "formal",
      "cocktail",
      "reception"
    ],
    "daily_rate": 1750,
    "image": "/images/outfits/ayan-crisp-white-silver-tailored-suit.jpg"
  },
  {
    "id": 10,
    "slug": "ayan-emerald-bandhgala",
    "name": "Ayan Emerald Bandhgala",
    "gender": "men",
    "category": "Bandhgala",
    "designer": "Ruhani Atelier",
    "color": "Emerald",
    "color_palette": "emerald",
    "fabric": "Silk Brocade",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "reception",
      "festive"
    ],
    "daily_rate": 2250,
    "image": "/images/outfits/ayan-emerald-bandhgala.jpg"
  },
  {
    "id": 11,
    "slug": "ayan-emerald-resort-co-ord",
    "name": "Ayan Emerald Resort Co-ord",
    "gender": "women",
    "category": "Resort Co-ord",
    "designer": "Maison Arjun",
    "color": "Emerald",
    "color_palette": "emerald",
    "fabric": "Linen Silk",
    "mood": "minimalist",
    "occasions": [
      "resort",
      "holiday",
      "day-event"
    ],
    "daily_rate": 1600,
    "image": "/images/outfits/ayan-emerald-resort-co-ord.jpg"
  },
  {
    "id": 12,
    "slug": "ayan-emerald-silk-sari",
    "name": "Ayan Emerald Silk Sari",
    "gender": "women",
    "category": "Silk Sari",
    "designer": "Ruhani Atelier",
    "color": "Emerald",
    "color_palette": "emerald",
    "fabric": "Chanderi Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "mehendi",
      "festive"
    ],
    "daily_rate": 2300,
    "image": "/images/outfits/ayan-emerald-silk-sari.jpg"
  },
  {
    "id": 13,
    "slug": "ayan-emerald-tailored-suit",
    "name": "Ayan Emerald Tailored Suit",
    "gender": "women",
    "category": "Tailored Suit",
    "designer": "Maison Arjun",
    "color": "Emerald",
    "color_palette": "emerald",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "formal",
      "cocktail",
      "reception"
    ],
    "daily_rate": 1750,
    "image": "/images/outfits/ayan-emerald-tailored-suit.jpg"
  },
  {
    "id": 14,
    "slug": "ayan-pearl-silver-gown",
    "name": "Ayan Pearl Evening Gown",
    "gender": "women",
    "category": "Evening Gown",
    "designer": "Ruhani Atelier",
    "color": "Pearl",
    "color_palette": "pearl-silver",
    "fabric": "Satin",
    "mood": "gala-ready",
    "occasions": [
      "black-tie",
      "gala",
      "reception"
    ],
    "daily_rate": 2500,
    "image": "/images/outfits/ayan-pearl-silver-gown.jpg"
  },
  {
    "id": 15,
    "slug": "ayan-pearl-silver-tailored-suit",
    "name": "Ayan Pearl Tailored Suit",
    "gender": "women",
    "category": "Tailored Suit",
    "designer": "Maison Arjun",
    "color": "Pearl",
    "color_palette": "pearl-silver",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "formal",
      "cocktail",
      "reception"
    ],
    "daily_rate": 2050,
    "image": "/images/outfits/ayan-pearl-silver-tailored-suit.jpg"
  },
  {
    "id": 16,
    "slug": "ayan-silver-grey-kurta-set",
    "name": "Ayan Silver-Grey Kurta Set",
    "gender": "women",
    "category": "Kurta Set",
    "designer": "Ruhani Atelier",
    "color": "Silver-Grey",
    "color_palette": "silver-grey",
    "fabric": "Handloom Cotton Silk",
    "mood": "festive",
    "occasions": [
      "festive",
      "puja",
      "day-wedding"
    ],
    "daily_rate": 1700,
    "image": "/images/outfits/ayan-silver-grey-kurta-set.jpg"
  },
  {
    "id": 17,
    "slug": "black-tuxedo",
    "name": "Black Midnight Black Tuxedo",
    "gender": "men",
    "category": "Tuxedo",
    "designer": "Maison Arjun",
    "color": "Midnight Black",
    "color_palette": "midnight-black",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "black-tie",
      "gala",
      "reception"
    ],
    "daily_rate": 2200,
    "image": "/images/outfits/black-tuxedo.png"
  },
  {
    "id": 18,
    "slug": "blush-pearl-anarkali",
    "name": "Blush Pearl Anarkali Set",
    "gender": "women",
    "category": "Anarkali Set",
    "designer": "Ruhani Atelier",
    "color": "Pearl",
    "color_palette": "pearl-silver",
    "fabric": "Matka Silk",
    "mood": "festive",
    "occasions": [
      "wedding-guest",
      "festive",
      "family-celebration"
    ],
    "daily_rate": 2100,
    "image": "/images/outfits/blush-pearl-anarkali.png"
  },
  {
    "id": 19,
    "slug": "burgundy-velvet-gown",
    "name": "Burgundy Burgundy Evening Gown",
    "gender": "women",
    "category": "Evening Gown",
    "designer": "Maison Arjun",
    "color": "Burgundy",
    "color_palette": "burgundy",
    "fabric": "Satin",
    "mood": "gala-ready",
    "occasions": [
      "black-tie",
      "gala",
      "reception"
    ],
    "daily_rate": 2650,
    "image": "/images/outfits/burgundy-velvet-gown.png"
  },
  {
    "id": 20,
    "slug": "champagne-column-gown",
    "name": "Champagne Champagne Evening Gown",
    "gender": "women",
    "category": "Evening Gown",
    "designer": "Ruhani Atelier",
    "color": "Champagne",
    "color_palette": "champagne",
    "fabric": "Satin",
    "mood": "gala-ready",
    "occasions": [
      "black-tie",
      "gala",
      "reception"
    ],
    "daily_rate": 2800,
    "image": "/images/outfits/champagne-column-gown.png"
  },
  {
    "id": 21,
    "slug": "champagne-tulle-sequin-gown",
    "name": "Champagne Champagne Evening Gown",
    "gender": "women",
    "category": "Evening Gown",
    "designer": "Maison Arjun",
    "color": "Champagne",
    "color_palette": "champagne",
    "fabric": "Satin",
    "mood": "gala-ready",
    "occasions": [
      "black-tie",
      "gala",
      "reception"
    ],
    "daily_rate": 2350,
    "image": "/images/outfits/champagne-tulle-sequin-gown.png"
  },
  {
    "id": 22,
    "slug": "cobalt-chanderi-sari",
    "name": "Cobalt Cobalt Silk Sari",
    "gender": "women",
    "category": "Silk Sari",
    "designer": "Ruhani Atelier",
    "color": "Cobalt",
    "color_palette": "cobalt-blue",
    "fabric": "Chanderi Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "mehendi",
      "festive"
    ],
    "daily_rate": 2000,
    "image": "/images/outfits/cobalt-chanderi-sari.png"
  },
  {
    "id": 23,
    "slug": "cocktail-dress",
    "name": "Cocktail Ivory Cocktail Dress",
    "gender": "women",
    "category": "Cocktail Dress",
    "designer": "Maison Arjun",
    "color": "Ivory",
    "color_palette": "ivory-gold",
    "fabric": "Crepe Satin",
    "mood": "romantic",
    "occasions": [
      "cocktail",
      "birthday",
      "engagement"
    ],
    "daily_rate": 1950,
    "image": "/images/outfits/cocktail-dress.png"
  },
  {
    "id": 24,
    "slug": "dev-cobalt-blue-anarkali-set",
    "name": "Dev Cobalt Anarkali Set",
    "gender": "women",
    "category": "Anarkali Set",
    "designer": "Ruhani Atelier",
    "color": "Cobalt",
    "color_palette": "cobalt-blue",
    "fabric": "Matka Silk",
    "mood": "festive",
    "occasions": [
      "wedding-guest",
      "festive",
      "family-celebration"
    ],
    "daily_rate": 2400,
    "image": "/images/outfits/dev-cobalt-blue-anarkali-set.jpg"
  },
  {
    "id": 25,
    "slug": "dev-emerald-structured-blazer",
    "name": "Dev Emerald Structured Blazer",
    "gender": "men",
    "category": "Structured Blazer",
    "designer": "Maison Arjun",
    "color": "Emerald",
    "color_palette": "emerald",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "formal",
      "cocktail",
      "work-event"
    ],
    "daily_rate": 1500,
    "image": "/images/outfits/dev-emerald-structured-blazer.jpg"
  },
  {
    "id": 26,
    "slug": "dev-marigold-yellow-gown",
    "name": "Dev Marigold Yellow Evening Gown",
    "gender": "women",
    "category": "Evening Gown",
    "designer": "Ruhani Atelier",
    "color": "Marigold Yellow",
    "color_palette": "marigold-yellow",
    "fabric": "Satin",
    "mood": "gala-ready",
    "occasions": [
      "black-tie",
      "gala",
      "reception"
    ],
    "daily_rate": 2500,
    "image": "/images/outfits/dev-marigold-yellow-gown.jpg"
  },
  {
    "id": 27,
    "slug": "emerald-sari",
    "name": "Emerald Emerald Silk Sari",
    "gender": "women",
    "category": "Silk Sari",
    "designer": "Maison Arjun",
    "color": "Emerald",
    "color_palette": "emerald",
    "fabric": "Chanderi Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "mehendi",
      "festive"
    ],
    "daily_rate": 2150,
    "image": "/images/outfits/emerald-sari.png"
  },
  {
    "id": 28,
    "slug": "emerald-velvet-bandhgala-men",
    "name": "Emerald Emerald Bandhgala",
    "gender": "men",
    "category": "Bandhgala",
    "designer": "Ruhani Atelier",
    "color": "Emerald",
    "color_palette": "emerald",
    "fabric": "Silk Brocade",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "reception",
      "festive"
    ],
    "daily_rate": 2550,
    "image": "/images/outfits/emerald-velvet-bandhgala-men.png"
  },
  {
    "id": 29,
    "slug": "gul-antique-gold-bandhgala",
    "name": "Gul Antique Gold Bandhgala",
    "gender": "men",
    "category": "Bandhgala",
    "designer": "Maison Arjun",
    "color": "Antique Gold",
    "color_palette": "antique-gold",
    "fabric": "Silk Brocade",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "reception",
      "festive"
    ],
    "daily_rate": 2100,
    "image": "/images/outfits/gul-antique-gold-bandhgala.jpg"
  },
  {
    "id": 30,
    "slug": "gul-sage-green-lehenga",
    "name": "Gul Sage Lehenga",
    "gender": "women",
    "category": "Lehenga",
    "designer": "Ruhani Atelier",
    "color": "Sage",
    "color_palette": "sage-green",
    "fabric": "Raw Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "sangeet",
      "festive"
    ],
    "daily_rate": 2750,
    "image": "/images/outfits/gul-sage-green-lehenga.jpg"
  },
  {
    "id": 31,
    "slug": "gul-vermilion-red-anarkali-set",
    "name": "Gul Vermilion Red Anarkali Set",
    "gender": "women",
    "category": "Anarkali Set",
    "designer": "Maison Arjun",
    "color": "Vermilion Red",
    "color_palette": "vermilion-red",
    "fabric": "Matka Silk",
    "mood": "festive",
    "occasions": [
      "wedding-guest",
      "festive",
      "family-celebration"
    ],
    "daily_rate": 2250,
    "image": "/images/outfits/gul-vermilion-red-anarkali-set.jpg"
  },
  {
    "id": 32,
    "slug": "hero-fashion",
    "name": "Hero Ivory Evening Ensemble",
    "gender": "women",
    "category": "Evening Ensemble",
    "designer": "Ruhani Atelier",
    "color": "Ivory",
    "color_palette": "ivory-gold",
    "fabric": "Silk",
    "mood": "minimalist",
    "occasions": [
      "cocktail",
      "formal",
      "festive"
    ],
    "daily_rate": 2050,
    "image": "/images/outfits/hero-fashion.png"
  },
  {
    "id": 33,
    "slug": "ivory-gold-sherwani",
    "name": "Ivory Ivory Sherwani",
    "gender": "men",
    "category": "Sherwani",
    "designer": "Maison Arjun",
    "color": "Ivory",
    "color_palette": "ivory-gold",
    "fabric": "Raw Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "sangeet",
      "festive"
    ],
    "daily_rate": 2400,
    "image": "/images/outfits/ivory-gold-sherwani.png"
  },
  {
    "id": 34,
    "slug": "ivory-lehenga",
    "name": "Ivory Ivory Lehenga",
    "gender": "women",
    "category": "Lehenga",
    "designer": "Ruhani Atelier",
    "color": "Ivory",
    "color_palette": "ivory-gold",
    "fabric": "Raw Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "sangeet",
      "festive"
    ],
    "daily_rate": 2750,
    "image": "/images/outfits/ivory-lehenga.png"
  },
  {
    "id": 35,
    "slug": "iyla-peach-blossom-embroidered-sharara",
    "name": "Iyla Peach Blossom Embroidered Sharara",
    "gender": "women",
    "category": "Embroidered Sharara",
    "designer": "Maison Arjun",
    "color": "Peach Blossom",
    "color_palette": "peach-blossom",
    "fabric": "Crepe Satin",
    "mood": "festive",
    "occasions": [
      "sangeet",
      "wedding-guest",
      "festive"
    ],
    "daily_rate": 2200,
    "image": "/images/outfits/iyla-peach-blossom-embroidered-sharara.jpg"
  },
  {
    "id": 36,
    "slug": "iyla-ruby-red-structured-blazer",
    "name": "Iyla Ruby Structured Blazer",
    "gender": "men",
    "category": "Structured Blazer",
    "designer": "Ruhani Atelier",
    "color": "Ruby",
    "color_palette": "ruby-red",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "formal",
      "cocktail",
      "work-event"
    ],
    "daily_rate": 1950,
    "image": "/images/outfits/iyla-ruby-red-structured-blazer.jpg"
  },
  {
    "id": 37,
    "slug": "iyla-terracotta-sherwani",
    "name": "Iyla Terracotta Sherwani",
    "gender": "men",
    "category": "Sherwani",
    "designer": "Maison Arjun",
    "color": "Terracotta",
    "color_palette": "terracotta",
    "fabric": "Raw Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "sangeet",
      "festive"
    ],
    "daily_rate": 2400,
    "image": "/images/outfits/iyla-terracotta-sherwani.jpg"
  },
  {
    "id": 38,
    "slug": "kayaan-ruby-red-tailored-suit",
    "name": "Kayaan Ruby Tailored Suit",
    "gender": "women",
    "category": "Tailored Suit",
    "designer": "Ruhani Atelier",
    "color": "Ruby",
    "color_palette": "ruby-red",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "formal",
      "cocktail",
      "reception"
    ],
    "daily_rate": 1900,
    "image": "/images/outfits/kayaan-ruby-red-tailored-suit.jpg"
  },
  {
    "id": 39,
    "slug": "lavender-tulle-gown",
    "name": "Lavender Lavender Evening Gown",
    "gender": "women",
    "category": "Evening Gown",
    "designer": "Maison Arjun",
    "color": "Lavender",
    "color_palette": "lavender",
    "fabric": "Satin",
    "mood": "gala-ready",
    "occasions": [
      "black-tie",
      "gala",
      "reception"
    ],
    "daily_rate": 2650,
    "image": "/images/outfits/lavender-tulle-gown.png"
  },
  {
    "id": 40,
    "slug": "mehr-peach-blossom-silk-kurta-with-churidar",
    "name": "Mehr Peach Blossom Kurta Set",
    "gender": "women",
    "category": "Kurta Set",
    "designer": "Ruhani Atelier",
    "color": "Peach Blossom",
    "color_palette": "peach-blossom",
    "fabric": "Handloom Cotton Silk",
    "mood": "festive",
    "occasions": [
      "festive",
      "puja",
      "day-wedding"
    ],
    "daily_rate": 1700,
    "image": "/images/outfits/mehr-peach-blossom-silk-kurta-with-churidar.jpg"
  },
  {
    "id": 41,
    "slug": "mehr-sage-green-tailored-suit",
    "name": "Mehr Sage Tailored Suit",
    "gender": "women",
    "category": "Tailored Suit",
    "designer": "Maison Arjun",
    "color": "Sage",
    "color_palette": "sage-green",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "formal",
      "cocktail",
      "reception"
    ],
    "daily_rate": 1750,
    "image": "/images/outfits/mehr-sage-green-tailored-suit.jpg"
  },
  {
    "id": 42,
    "slug": "mehr-silver-grey-cocktail-dress",
    "name": "Mehr Silver-Grey Cocktail Dress",
    "gender": "women",
    "category": "Cocktail Dress",
    "designer": "Ruhani Atelier",
    "color": "Silver-Grey",
    "color_palette": "silver-grey",
    "fabric": "Crepe Satin",
    "mood": "romantic",
    "occasions": [
      "cocktail",
      "birthday",
      "engagement"
    ],
    "daily_rate": 1800,
    "image": "/images/outfits/mehr-silver-grey-cocktail-dress.jpg"
  },
  {
    "id": 43,
    "slug": "midnight-wool-tailored-suit-men",
    "name": "Midnight Midnight Black Tailored Suit",
    "gender": "women",
    "category": "Tailored Suit",
    "designer": "Maison Arjun",
    "color": "Midnight Black",
    "color_palette": "midnight-black",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "formal",
      "cocktail",
      "reception"
    ],
    "daily_rate": 2050,
    "image": "/images/outfits/midnight-wool-tailored-suit-men.png"
  },
  {
    "id": 44,
    "slug": "mirza-dusty-rose-cape-gown",
    "name": "Mirza Dusty Rose Cape Gown",
    "gender": "women",
    "category": "Cape Gown",
    "designer": "Ruhani Atelier",
    "color": "Dusty Rose",
    "color_palette": "dusty-rose",
    "fabric": "Satin Organza",
    "mood": "gala-ready",
    "occasions": [
      "black-tie",
      "gala",
      "red-carpet"
    ],
    "daily_rate": 2950,
    "image": "/images/outfits/mirza-dusty-rose-cape-gown.jpg"
  },
  {
    "id": 45,
    "slug": "mirza-gunmetal-grey-tailored-suit",
    "name": "Mirza Gunmetal Grey Tailored Suit",
    "gender": "women",
    "category": "Tailored Suit",
    "designer": "Maison Arjun",
    "color": "Gunmetal Grey",
    "color_palette": "gunmetal-grey",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "formal",
      "cocktail",
      "reception"
    ],
    "daily_rate": 1750,
    "image": "/images/outfits/mirza-gunmetal-grey-tailored-suit.jpg"
  },
  {
    "id": 46,
    "slug": "mirza-rose-gold-evening-maxi",
    "name": "Mirza Rose Gold Evening Gown",
    "gender": "women",
    "category": "Evening Gown",
    "designer": "Ruhani Atelier",
    "color": "Rose Gold",
    "color_palette": "rose-gold",
    "fabric": "Satin",
    "mood": "gala-ready",
    "occasions": [
      "black-tie",
      "gala",
      "reception"
    ],
    "daily_rate": 2500,
    "image": "/images/outfits/mirza-rose-gold-evening-maxi.jpg"
  },
  {
    "id": 47,
    "slug": "mirza-rose-gold-structured-trench-coat",
    "name": "Mirza Rose Gold Structured Trench Coat",
    "gender": "unisex",
    "category": "Structured Trench Coat",
    "designer": "Maison Arjun",
    "color": "Rose Gold",
    "color_palette": "rose-gold",
    "fabric": "Linen Silk",
    "mood": "old-money",
    "occasions": [
      "resort",
      "travel",
      "day-event"
    ],
    "daily_rate": 1900,
    "image": "/images/outfits/mirza-rose-gold-structured-trench-coat.jpg"
  },
  {
    "id": 48,
    "slug": "nazaakat-champagne-bandhgala",
    "name": "Nazaakat Champagne Bandhgala",
    "gender": "men",
    "category": "Bandhgala",
    "designer": "Ruhani Atelier",
    "color": "Champagne",
    "color_palette": "champagne",
    "fabric": "Silk Brocade",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "reception",
      "festive"
    ],
    "daily_rate": 2550,
    "image": "/images/outfits/nazaakat-champagne-bandhgala.jpg"
  },
  {
    "id": 49,
    "slug": "nazaakat-coral-pink-velvet-dinner-jacket",
    "name": "Nazaakat Coral Pink Velvet Dinner Jacket",
    "gender": "men",
    "category": "Velvet Dinner Jacket",
    "designer": "Maison Arjun",
    "color": "Coral Pink",
    "color_palette": "coral-pink",
    "fabric": "Velvet",
    "mood": "dramatic",
    "occasions": [
      "black-tie",
      "gala",
      "reception"
    ],
    "daily_rate": 2150,
    "image": "/images/outfits/nazaakat-coral-pink-velvet-dinner-jacket.jpg"
  },
  {
    "id": 50,
    "slug": "nazaakat-midnight-black-kurta-set",
    "name": "Nazaakat Midnight Black Kurta Set",
    "gender": "women",
    "category": "Kurta Set",
    "designer": "Ruhani Atelier",
    "color": "Midnight Black",
    "color_palette": "midnight-black",
    "fabric": "Handloom Cotton Silk",
    "mood": "festive",
    "occasions": [
      "festive",
      "puja",
      "day-wedding"
    ],
    "daily_rate": 1400,
    "image": "/images/outfits/nazaakat-midnight-black-kurta-set.jpg"
  },
  {
    "id": 51,
    "slug": "nazaakat-midnight-black-lehenga",
    "name": "Nazaakat Midnight Black Lehenga",
    "gender": "women",
    "category": "Lehenga",
    "designer": "Maison Arjun",
    "color": "Midnight Black",
    "color_palette": "midnight-black",
    "fabric": "Raw Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "sangeet",
      "festive"
    ],
    "daily_rate": 2900,
    "image": "/images/outfits/nazaakat-midnight-black-lehenga.jpg"
  },
  {
    "id": 52,
    "slug": "nazaakat-midnight-black-resort-co-ord",
    "name": "Nazaakat Midnight Black Resort Co-ord",
    "gender": "women",
    "category": "Resort Co-ord",
    "designer": "Ruhani Atelier",
    "color": "Midnight Black",
    "color_palette": "midnight-black",
    "fabric": "Linen Silk",
    "mood": "minimalist",
    "occasions": [
      "resort",
      "holiday",
      "day-event"
    ],
    "daily_rate": 1750,
    "image": "/images/outfits/nazaakat-midnight-black-resort-co-ord.jpg"
  },
  {
    "id": 53,
    "slug": "nazaakat-midnight-black-sherwani",
    "name": "Nazaakat Midnight Black Sherwani",
    "gender": "men",
    "category": "Sherwani",
    "designer": "Maison Arjun",
    "color": "Midnight Black",
    "color_palette": "midnight-black",
    "fabric": "Raw Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "sangeet",
      "festive"
    ],
    "daily_rate": 2400,
    "image": "/images/outfits/nazaakat-midnight-black-sherwani.jpg"
  },
  {
    "id": 54,
    "slug": "nazaakat-pearl-silver-luxury-knit-set",
    "name": "Nazaakat Pearl Luxury Knit Set",
    "gender": "unisex",
    "category": "Luxury Knit Set",
    "designer": "Ruhani Atelier",
    "color": "Pearl",
    "color_palette": "pearl-silver",
    "fabric": "Raw Silk",
    "mood": "old-money",
    "occasions": [
      "resort",
      "travel",
      "day-event"
    ],
    "daily_rate": 1500,
    "image": "/images/outfits/nazaakat-pearl-silver-luxury-knit-set.jpg"
  },
  {
    "id": 55,
    "slug": "nazaakat-plum-anarkali-set",
    "name": "Nazaakat Plum Anarkali Set",
    "gender": "women",
    "category": "Anarkali Set",
    "designer": "Maison Arjun",
    "color": "Plum",
    "color_palette": "plum",
    "fabric": "Matka Silk",
    "mood": "festive",
    "occasions": [
      "wedding-guest",
      "festive",
      "family-celebration"
    ],
    "daily_rate": 2250,
    "image": "/images/outfits/nazaakat-plum-anarkali-set.jpg"
  },
  {
    "id": 56,
    "slug": "nazaakat-plum-tuxedo",
    "name": "Nazaakat Plum Tuxedo",
    "gender": "men",
    "category": "Tuxedo",
    "designer": "Ruhani Atelier",
    "color": "Plum",
    "color_palette": "plum",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "black-tie",
      "gala",
      "reception"
    ],
    "daily_rate": 2650,
    "image": "/images/outfits/nazaakat-plum-tuxedo.jpg"
  },
  {
    "id": 57,
    "slug": "nazaakat-sage-green-kurta-set",
    "name": "Nazaakat Sage Kurta Set",
    "gender": "women",
    "category": "Kurta Set",
    "designer": "Maison Arjun",
    "color": "Sage",
    "color_palette": "sage-green",
    "fabric": "Handloom Cotton Silk",
    "mood": "festive",
    "occasions": [
      "festive",
      "puja",
      "day-wedding"
    ],
    "daily_rate": 1250,
    "image": "/images/outfits/nazaakat-sage-green-kurta-set.jpg"
  },
  {
    "id": 58,
    "slug": "nazaakat-sage-green-sculpted-midi-dress",
    "name": "Nazaakat Sage Cocktail Dress",
    "gender": "women",
    "category": "Cocktail Dress",
    "designer": "Ruhani Atelier",
    "color": "Sage",
    "color_palette": "sage-green",
    "fabric": "Crepe Satin",
    "mood": "romantic",
    "occasions": [
      "cocktail",
      "birthday",
      "engagement"
    ],
    "daily_rate": 1800,
    "image": "/images/outfits/nazaakat-sage-green-sculpted-midi-dress.jpg"
  },
  {
    "id": 59,
    "slug": "noor-bronze-lehenga",
    "name": "Noor Bronze Lehenga",
    "gender": "women",
    "category": "Lehenga",
    "designer": "Maison Arjun",
    "color": "Bronze",
    "color_palette": "bronze",
    "fabric": "Raw Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "sangeet",
      "festive"
    ],
    "daily_rate": 2900,
    "image": "/images/outfits/noor-bronze-lehenga.jpg"
  },
  {
    "id": 60,
    "slug": "noor-burgundy-oversized-blazer",
    "name": "Noor Burgundy Oversized Blazer",
    "gender": "unisex",
    "category": "Oversized Blazer",
    "designer": "Ruhani Atelier",
    "color": "Burgundy",
    "color_palette": "burgundy",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "formal",
      "cocktail",
      "work-event"
    ],
    "daily_rate": 1900,
    "image": "/images/outfits/noor-burgundy-oversized-blazer.jpg"
  },
  {
    "id": 61,
    "slug": "noor-crisp-white-silver-dinner-suit",
    "name": "Noor Crisp White Tuxedo",
    "gender": "men",
    "category": "Tuxedo",
    "designer": "Maison Arjun",
    "color": "Crisp White",
    "color_palette": "crisp-white-silver",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "black-tie",
      "gala",
      "reception"
    ],
    "daily_rate": 2200,
    "image": "/images/outfits/noor-crisp-white-silver-dinner-suit.jpg"
  },
  {
    "id": 62,
    "slug": "noor-ivory-kurta-set",
    "name": "Noor Ivory Kurta Set",
    "gender": "women",
    "category": "Kurta Set",
    "designer": "Ruhani Atelier",
    "color": "Ivory",
    "color_palette": "ivory-gold",
    "fabric": "Handloom Cotton Silk",
    "mood": "festive",
    "occasions": [
      "festive",
      "puja",
      "day-wedding"
    ],
    "daily_rate": 1400,
    "image": "/images/outfits/noor-ivory-kurta-set.png"
  },
  {
    "id": 63,
    "slug": "noor-plum-resort-co-ord",
    "name": "Noor Plum Resort Co-ord",
    "gender": "women",
    "category": "Resort Co-ord",
    "designer": "Maison Arjun",
    "color": "Plum",
    "color_palette": "plum",
    "fabric": "Linen Silk",
    "mood": "minimalist",
    "occasions": [
      "resort",
      "holiday",
      "day-event"
    ],
    "daily_rate": 1600,
    "image": "/images/outfits/noor-plum-resort-co-ord.jpg"
  },
  {
    "id": 64,
    "slug": "onyx-silk-kurta",
    "name": "Onyx Midnight Black Kurta Set",
    "gender": "women",
    "category": "Kurta Set",
    "designer": "Ruhani Atelier",
    "color": "Midnight Black",
    "color_palette": "midnight-black",
    "fabric": "Handloom Cotton Silk",
    "mood": "festive",
    "occasions": [
      "festive",
      "puja",
      "day-wedding"
    ],
    "daily_rate": 1700,
    "image": "/images/outfits/onyx-silk-kurta.png"
  },
  {
    "id": 65,
    "slug": "pearl-georgette-evening-maxi",
    "name": "Pearl Pearl Evening Gown",
    "gender": "women",
    "category": "Evening Gown",
    "designer": "Maison Arjun",
    "color": "Pearl",
    "color_palette": "pearl-silver",
    "fabric": "Satin",
    "mood": "gala-ready",
    "occasions": [
      "black-tie",
      "gala",
      "reception"
    ],
    "daily_rate": 2350,
    "image": "/images/outfits/pearl-georgette-evening-maxi.png"
  },
  {
    "id": 66,
    "slug": "plum-matka-silk-sherwani",
    "name": "Plum Plum Sherwani",
    "gender": "men",
    "category": "Sherwani",
    "designer": "Ruhani Atelier",
    "color": "Plum",
    "color_palette": "plum",
    "fabric": "Raw Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "sangeet",
      "festive"
    ],
    "daily_rate": 2550,
    "image": "/images/outfits/plum-matka-silk-sherwani.png"
  },
  {
    "id": 67,
    "slug": "riwaayat-champagne-oversized-blazer",
    "name": "Riwaayat Champagne Oversized Blazer",
    "gender": "unisex",
    "category": "Oversized Blazer",
    "designer": "Maison Arjun",
    "color": "Champagne",
    "color_palette": "champagne",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "formal",
      "cocktail",
      "work-event"
    ],
    "daily_rate": 1750,
    "image": "/images/outfits/riwaayat-champagne-oversized-blazer.jpg"
  },
  {
    "id": 68,
    "slug": "riwaayat-saffron-nehru-jacket-set",
    "name": "Riwaayat Saffron Nehru Jacket Set",
    "gender": "men",
    "category": "Nehru Jacket Set",
    "designer": "Ruhani Atelier",
    "color": "Saffron",
    "color_palette": "saffron",
    "fabric": "Handloom Cotton Silk",
    "mood": "festive",
    "occasions": [
      "wedding-guest",
      "festive",
      "family-celebration"
    ],
    "daily_rate": 2000,
    "image": "/images/outfits/riwaayat-saffron-nehru-jacket-set.jpg"
  },
  {
    "id": 69,
    "slug": "riwaayat-terracotta-evening-maxi",
    "name": "Riwaayat Terracotta Evening Gown",
    "gender": "women",
    "category": "Evening Gown",
    "designer": "Maison Arjun",
    "color": "Terracotta",
    "color_palette": "terracotta",
    "fabric": "Satin",
    "mood": "gala-ready",
    "occasions": [
      "black-tie",
      "gala",
      "reception"
    ],
    "daily_rate": 2350,
    "image": "/images/outfits/riwaayat-terracotta-evening-maxi.jpg"
  },
  {
    "id": 70,
    "slug": "rose-gold-organza-sari",
    "name": "Rose Rose Gold Silk Sari",
    "gender": "women",
    "category": "Silk Sari",
    "designer": "Ruhani Atelier",
    "color": "Rose Gold",
    "color_palette": "rose-gold",
    "fabric": "Chanderi Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "mehendi",
      "festive"
    ],
    "daily_rate": 2000,
    "image": "/images/outfits/rose-gold-organza-sari.png"
  },
  {
    "id": 71,
    "slug": "rose-gold-satin-organza-sari",
    "name": "Rose Rose Gold Silk Sari",
    "gender": "women",
    "category": "Silk Sari",
    "designer": "Maison Arjun",
    "color": "Rose Gold",
    "color_palette": "rose-gold",
    "fabric": "Chanderi Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "mehendi",
      "festive"
    ],
    "daily_rate": 2150,
    "image": "/images/outfits/rose-gold-satin-organza-sari.png"
  },
  {
    "id": 72,
    "slug": "roshan-cobalt-blue-resort-co-ord",
    "name": "Roshan Cobalt Resort Co-ord",
    "gender": "women",
    "category": "Resort Co-ord",
    "designer": "Ruhani Atelier",
    "color": "Cobalt",
    "color_palette": "cobalt-blue",
    "fabric": "Linen Silk",
    "mood": "minimalist",
    "occasions": [
      "resort",
      "holiday",
      "day-event"
    ],
    "daily_rate": 1750,
    "image": "/images/outfits/roshan-cobalt-blue-resort-co-ord.jpg"
  },
  {
    "id": 73,
    "slug": "roshan-mint-sage-kurta-set",
    "name": "Roshan Sage Kurta Set",
    "gender": "women",
    "category": "Kurta Set",
    "designer": "Maison Arjun",
    "color": "Sage",
    "color_palette": "sage-green",
    "fabric": "Handloom Cotton Silk",
    "mood": "festive",
    "occasions": [
      "festive",
      "puja",
      "day-wedding"
    ],
    "daily_rate": 1250,
    "image": "/images/outfits/roshan-mint-sage-kurta-set.jpg"
  },
  {
    "id": 74,
    "slug": "ruby-crepe-satin-cocktail-dress",
    "name": "Ruby Ruby Cocktail Dress",
    "gender": "women",
    "category": "Cocktail Dress",
    "designer": "Ruhani Atelier",
    "color": "Ruby",
    "color_palette": "ruby-red",
    "fabric": "Crepe Satin",
    "mood": "romantic",
    "occasions": [
      "cocktail",
      "birthday",
      "engagement"
    ],
    "daily_rate": 1800,
    "image": "/images/outfits/ruby-crepe-satin-cocktail-dress.png"
  },
  {
    "id": 75,
    "slug": "saanjh-gunmetal-grey-tunic-and-wide-leg-set",
    "name": "Saanjh Gunmetal Grey Resort Co-ord",
    "gender": "women",
    "category": "Resort Co-ord",
    "designer": "Maison Arjun",
    "color": "Gunmetal Grey",
    "color_palette": "gunmetal-grey",
    "fabric": "Linen Silk",
    "mood": "minimalist",
    "occasions": [
      "resort",
      "holiday",
      "day-event"
    ],
    "daily_rate": 1600,
    "image": "/images/outfits/saanjh-gunmetal-grey-tunic-and-wide-leg-set.jpg"
  },
  {
    "id": 76,
    "slug": "saffron-banarasi-sari",
    "name": "Saffron Saffron Silk Sari",
    "gender": "women",
    "category": "Silk Sari",
    "designer": "Ruhani Atelier",
    "color": "Saffron",
    "color_palette": "saffron",
    "fabric": "Chanderi Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "mehendi",
      "festive"
    ],
    "daily_rate": 2300,
    "image": "/images/outfits/saffron-banarasi-sari.png"
  },
  {
    "id": 77,
    "slug": "saffron-handloom-kurta-set",
    "name": "Saffron Saffron Kurta Set",
    "gender": "women",
    "category": "Kurta Set",
    "designer": "Maison Arjun",
    "color": "Saffron",
    "color_palette": "saffron",
    "fabric": "Handloom Cotton Silk",
    "mood": "festive",
    "occasions": [
      "festive",
      "puja",
      "day-wedding"
    ],
    "daily_rate": 1250,
    "image": "/images/outfits/saffron-handloom-kurta-set.png"
  },
  {
    "id": 78,
    "slug": "sage-linen-silk-resort-coord",
    "name": "Sage Sage Evening Ensemble",
    "gender": "women",
    "category": "Evening Ensemble",
    "designer": "Ruhani Atelier",
    "color": "Sage",
    "color_palette": "sage-green",
    "fabric": "Silk",
    "mood": "minimalist",
    "occasions": [
      "cocktail",
      "formal",
      "festive"
    ],
    "daily_rate": 1750,
    "image": "/images/outfits/sage-linen-silk-resort-coord.png"
  },
  {
    "id": 79,
    "slug": "samaira-dusty-rose-resort-co-ord",
    "name": "Samaira Dusty Rose Resort Co-ord",
    "gender": "women",
    "category": "Resort Co-ord",
    "designer": "Maison Arjun",
    "color": "Dusty Rose",
    "color_palette": "dusty-rose",
    "fabric": "Linen Silk",
    "mood": "minimalist",
    "occasions": [
      "resort",
      "holiday",
      "day-event"
    ],
    "daily_rate": 1600,
    "image": "/images/outfits/samaira-dusty-rose-resort-co-ord.jpg"
  },
  {
    "id": 80,
    "slug": "samaira-plum-structured-trench-coat",
    "name": "Samaira Plum Structured Trench Coat",
    "gender": "unisex",
    "category": "Structured Trench Coat",
    "designer": "Ruhani Atelier",
    "color": "Plum",
    "color_palette": "plum",
    "fabric": "Linen Silk",
    "mood": "old-money",
    "occasions": [
      "resort",
      "travel",
      "day-event"
    ],
    "daily_rate": 2050,
    "image": "/images/outfits/samaira-plum-structured-trench-coat.jpg"
  },
  {
    "id": 81,
    "slug": "samaira-saffron-cape-gown",
    "name": "Samaira Saffron Cape Gown",
    "gender": "women",
    "category": "Cape Gown",
    "designer": "Maison Arjun",
    "color": "Saffron",
    "color_palette": "saffron",
    "fabric": "Satin Organza",
    "mood": "gala-ready",
    "occasions": [
      "black-tie",
      "gala",
      "red-carpet"
    ],
    "daily_rate": 2500,
    "image": "/images/outfits/samaira-saffron-cape-gown.jpg"
  },
  {
    "id": 82,
    "slug": "sapphire-velvet-bandhgala",
    "name": "Sapphire Powder Blue Bandhgala",
    "gender": "men",
    "category": "Bandhgala",
    "designer": "Ruhani Atelier",
    "color": "Powder Blue",
    "color_palette": "powder-blue",
    "fabric": "Silk Brocade",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "reception",
      "festive"
    ],
    "daily_rate": 2250,
    "image": "/images/outfits/sapphire-velvet-bandhgala.png"
  },
  {
    "id": 83,
    "slug": "shahi-burgundy-tailored-suit",
    "name": "Shahi Burgundy Tailored Suit",
    "gender": "women",
    "category": "Tailored Suit",
    "designer": "Maison Arjun",
    "color": "Burgundy",
    "color_palette": "burgundy",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "formal",
      "cocktail",
      "reception"
    ],
    "daily_rate": 2050,
    "image": "/images/outfits/shahi-burgundy-tailored-suit.jpg"
  },
  {
    "id": 84,
    "slug": "shahi-burnt-orange-silk-sari",
    "name": "Shahi Burnt Orange Silk Sari",
    "gender": "women",
    "category": "Silk Sari",
    "designer": "Ruhani Atelier",
    "color": "Burnt Orange",
    "color_palette": "burnt-orange",
    "fabric": "Chanderi Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "mehendi",
      "festive"
    ],
    "daily_rate": 2300,
    "image": "/images/outfits/shahi-burnt-orange-silk-sari.jpg"
  },
  {
    "id": 85,
    "slug": "shahi-mint-sage-panelled-bandhgala",
    "name": "Shahi Sage Bandhgala",
    "gender": "men",
    "category": "Bandhgala",
    "designer": "Maison Arjun",
    "color": "Sage",
    "color_palette": "sage-green",
    "fabric": "Silk Brocade",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "reception",
      "festive"
    ],
    "daily_rate": 2100,
    "image": "/images/outfits/shahi-mint-sage-panelled-bandhgala.jpg"
  },
  {
    "id": 86,
    "slug": "shahi-sage-green-anarkali-set",
    "name": "Shahi Sage Anarkali Set",
    "gender": "women",
    "category": "Anarkali Set",
    "designer": "Ruhani Atelier",
    "color": "Sage",
    "color_palette": "sage-green",
    "fabric": "Matka Silk",
    "mood": "festive",
    "occasions": [
      "wedding-guest",
      "festive",
      "family-celebration"
    ],
    "daily_rate": 2100,
    "image": "/images/outfits/shahi-sage-green-anarkali-set.jpg"
  },
  {
    "id": 87,
    "slug": "sufi-bronze-formal-three-piece",
    "name": "Sufi Bronze Formal Three-Piece",
    "gender": "men",
    "category": "Formal Three-Piece",
    "designer": "Maison Arjun",
    "color": "Bronze",
    "color_palette": "bronze",
    "fabric": "Italian Wool",
    "mood": "old-money",
    "occasions": [
      "formal",
      "black-tie",
      "gala"
    ],
    "daily_rate": 2600,
    "image": "/images/outfits/sufi-bronze-formal-three-piece.jpg"
  },
  {
    "id": 88,
    "slug": "sufi-lavender-resort-co-ord",
    "name": "Sufi Lavender Resort Co-ord",
    "gender": "women",
    "category": "Resort Co-ord",
    "designer": "Ruhani Atelier",
    "color": "Lavender",
    "color_palette": "lavender",
    "fabric": "Linen Silk",
    "mood": "minimalist",
    "occasions": [
      "resort",
      "holiday",
      "day-event"
    ],
    "daily_rate": 1750,
    "image": "/images/outfits/sufi-lavender-resort-co-ord.jpg"
  },
  {
    "id": 89,
    "slug": "sunehri-cobalt-blue-sherwani",
    "name": "Sunehri Cobalt Sherwani",
    "gender": "men",
    "category": "Sherwani",
    "designer": "Maison Arjun",
    "color": "Cobalt",
    "color_palette": "cobalt-blue",
    "fabric": "Raw Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "sangeet",
      "festive"
    ],
    "daily_rate": 2400,
    "image": "/images/outfits/sunehri-cobalt-blue-sherwani.jpg"
  },
  {
    "id": 90,
    "slug": "sunehri-ivory-gold-silk-sari",
    "name": "Sunehri Ivory Silk Sari",
    "gender": "women",
    "category": "Silk Sari",
    "designer": "Ruhani Atelier",
    "color": "Ivory",
    "color_palette": "ivory-gold",
    "fabric": "Chanderi Silk",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "mehendi",
      "festive"
    ],
    "daily_rate": 2000,
    "image": "/images/outfits/sunehri-ivory-gold-silk-sari.jpg"
  },
  {
    "id": 91,
    "slug": "tara-marigold-yellow-safari-suit",
    "name": "Tara Marigold Yellow Structured Blazer",
    "gender": "men",
    "category": "Structured Blazer",
    "designer": "Maison Arjun",
    "color": "Marigold Yellow",
    "color_palette": "marigold-yellow",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "formal",
      "cocktail",
      "work-event"
    ],
    "daily_rate": 1800,
    "image": "/images/outfits/tara-marigold-yellow-safari-suit.jpg"
  },
  {
    "id": 92,
    "slug": "tara-pearl-silver-kurta-set",
    "name": "Tara Pearl Kurta Set",
    "gender": "women",
    "category": "Kurta Set",
    "designer": "Ruhani Atelier",
    "color": "Pearl",
    "color_palette": "pearl-silver",
    "fabric": "Handloom Cotton Silk",
    "mood": "festive",
    "occasions": [
      "festive",
      "puja",
      "day-wedding"
    ],
    "daily_rate": 1700,
    "image": "/images/outfits/tara-pearl-silver-kurta-set.jpg"
  },
  {
    "id": 93,
    "slug": "vihaan-powder-blue-tuxedo",
    "name": "Vihaan Powder Blue Tuxedo",
    "gender": "men",
    "category": "Tuxedo",
    "designer": "Maison Arjun",
    "color": "Powder Blue",
    "color_palette": "powder-blue",
    "fabric": "Italian Wool",
    "mood": "minimalist",
    "occasions": [
      "black-tie",
      "gala",
      "reception"
    ],
    "daily_rate": 2200,
    "image": "/images/outfits/vihaan-powder-blue-tuxedo.jpg"
  },
  {
    "id": 94,
    "slug": "vihaan-ruby-red-embroidered-sharara",
    "name": "Vihaan Ruby Embroidered Sharara",
    "gender": "women",
    "category": "Embroidered Sharara",
    "designer": "Ruhani Atelier",
    "color": "Ruby",
    "color_palette": "ruby-red",
    "fabric": "Crepe Satin",
    "mood": "festive",
    "occasions": [
      "sangeet",
      "wedding-guest",
      "festive"
    ],
    "daily_rate": 2050,
    "image": "/images/outfits/vihaan-ruby-red-embroidered-sharara.jpg"
  },
  {
    "id": 95,
    "slug": "zar-burgundy-embroidered-sharara",
    "name": "Zar Burgundy Embroidered Sharara",
    "gender": "women",
    "category": "Embroidered Sharara",
    "designer": "Maison Arjun",
    "color": "Burgundy",
    "color_palette": "burgundy",
    "fabric": "Crepe Satin",
    "mood": "festive",
    "occasions": [
      "sangeet",
      "wedding-guest",
      "festive"
    ],
    "daily_rate": 2200,
    "image": "/images/outfits/zar-burgundy-embroidered-sharara.jpg"
  },
  {
    "id": 96,
    "slug": "zar-ivory-gold-resort-co-ord",
    "name": "Zar Ivory Resort Co-ord",
    "gender": "women",
    "category": "Resort Co-ord",
    "designer": "Ruhani Atelier",
    "color": "Ivory",
    "color_palette": "ivory-gold",
    "fabric": "Linen Silk",
    "mood": "minimalist",
    "occasions": [
      "resort",
      "holiday",
      "day-event"
    ],
    "daily_rate": 1750,
    "image": "/images/outfits/zar-ivory-gold-resort-co-ord.jpg"
  },
  {
    "id": 97,
    "slug": "zar-saffron-bandhgala",
    "name": "Zar Saffron Bandhgala",
    "gender": "men",
    "category": "Bandhgala",
    "designer": "Maison Arjun",
    "color": "Saffron",
    "color_palette": "saffron",
    "fabric": "Silk Brocade",
    "mood": "royal-heritage",
    "occasions": [
      "wedding-guest",
      "reception",
      "festive"
    ],
    "daily_rate": 2100,
    "image": "/images/outfits/zar-saffron-bandhgala.jpg"
  },
  {
    "id": 98,
    "slug": "zar-vermilion-red-nehru-jacket-set",
    "name": "Zar Vermilion Red Nehru Jacket Set",
    "gender": "men",
    "category": "Nehru Jacket Set",
    "designer": "Ruhani Atelier",
    "color": "Vermilion Red",
    "color_palette": "vermilion-red",
    "fabric": "Handloom Cotton Silk",
    "mood": "festive",
    "occasions": [
      "wedding-guest",
      "festive",
      "family-celebration"
    ],
    "daily_rate": 1700,
    "image": "/images/outfits/zar-vermilion-red-nehru-jacket-set.jpg"
  },
  {
    "id": 99,
    "slug": "zoya-plum-sculpted-midi-dress",
    "name": "Zoya Plum Cocktail Dress",
    "gender": "women",
    "category": "Cocktail Dress",
    "designer": "Maison Arjun",
    "color": "Plum",
    "color_palette": "plum",
    "fabric": "Crepe Satin",
    "mood": "romantic",
    "occasions": [
      "cocktail",
      "birthday",
      "engagement"
    ],
    "daily_rate": 1950,
    "image": "/images/outfits/zoya-plum-sculpted-midi-dress.jpg"
  },
  {
    "id": 100,
    "slug": "zoya-powder-blue-paneled-sharara-set",
    "name": "Zoya Powder Blue Embroidered Sharara",
    "gender": "women",
    "category": "Embroidered Sharara",
    "designer": "Ruhani Atelier",
    "color": "Powder Blue",
    "color_palette": "powder-blue",
    "fabric": "Crepe Satin",
    "mood": "festive",
    "occasions": [
      "sangeet",
      "wedding-guest",
      "festive"
    ],
    "daily_rate": 2350,
    "image": "/images/outfits/zoya-powder-blue-paneled-sharara-set.jpg"
  },
  {
    "id": 101,
    "slug": "aabha-emerald-anarkali-set",
    "name": "Aabha Emerald Anarkali Set",
    "gender": "women",
    "category": "Anarkali Set",
    "designer": "Maison Arjun",
    "color": "Emerald",
    "color_palette": "emerald",
    "fabric": "Matka Silk",
    "mood": "festive",
    "occasions": [
      "wedding-guest",
      "festive",
      "family-celebration"
    ],
    "daily_rate": 1950,
    "image": "/images/outfits/aabha-emerald-anarkali-set.png"
  }
];

export function getOutfitBySlug(slug: string): Outfit | undefined {
  return CATALOG.find((item) => item.slug === slug);
}
