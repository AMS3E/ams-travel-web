export type Category =
  | "Attractions"
  | "Restaurants"
  | "Hotels"
  | "Activities"
  | "Events"
  | "Tours";
export type Province =
  | "Siem Reap"
  | "Phnom Penh"
  | "Kampot"
  | "Kep"
  | "Sihanoukville"
  | "Mondulkiri"
  | "Battambang";

export interface Place {
  id: string;
  name: string;
  category: Category;
  province: Province;
  rating: number;
  reviews: number;
  priceRange: "$" | "$$" | "$$$" | "$$$$";
  description: string;
  editorialSummary: string;
  photos: string[];
  contact: {
    phone?: string;
    website?: string;
    email?: string;
  };
  location: {
    address: string;
    lat: number;
    lng: number;
  };
  tags: string[];
  isFeatured?: boolean;
}

export interface CulturalTip {
  id: string;
  title: string;
  category: "Etiquette" | "Dress Code" | "Language" | "Customs";
  content: string;
  icon: string;
}

export interface TourGuide {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  languages: string[];
  pricePerDay: number;
  bio: string;
  province: Province;
}

export interface TourPackage {
  id: string;
  name: string;
  description: string;
  editorialSummary: string;
  province: Province;
  rating: number;
  reviews: number;
  priceRange: "$" | "$$" | "$$$" | "$$$$";
  basePrice: number;
  photos: string[];
  durationDays: number;
  defaultHotels: string[];       // place IDs
  defaultAttractions: string[];  // place IDs
  defaultRestaurants: string[];  // place IDs
  defaultGuides: string[];       // guide IDs
}

export const mockPlaces: Place[] = [
  {
    id: "1",
    name: "Angkor Wat Temple Complex",
    category: "Attractions",
    province: "Siem Reap",
    rating: 4.9,
    reviews: 12500,
    priceRange: "$$",
    description:
      "Angkor Wat is a temple complex in Cambodia and the largest religious monument in the world by land area. Originally constructed as a Hindu temple dedicated to the god Vishnu for the Khmer Empire, it was gradually transformed into a Buddhist temple towards the end of the 12th century.",
    editorialSummary:
      "The crown jewel of Cambodia. A must-visit UNESCO World Heritage site that defines the nation's history and architectural brilliance. Best viewed at sunrise.",
    photos: [
      "https://picsum.photos/seed/angkor1/1000/800",
      "https://picsum.photos/seed/angkor2/1000/800",
      "https://picsum.photos/seed/angkor3/1000/800"
    ],
    contact: {
      website: "https://angkorenterprise.gov.kh/",
    },
    location: {
      address: "Angkor Archaeological Park, Siem Reap",
      lat: 13.4125,
      lng: 103.8667,
    },
    tags: ["Family friendly", "History", "Culture", "Photography"],
    isFeatured: true,
  },
  {
    id: "2",
    name: "Bokor National Park",
    category: "Activities",
    province: "Kampot",
    rating: 4.5,
    reviews: 3200,
    priceRange: "$",
    description:
      "Preah Monivong Bokor National Park is a national park in southern Cambodia's Kampot Province that was established in 1993 and covers 1,041 km2. It is designated as an ASEAN Heritage Park.",
    editorialSummary:
      "A misty, atmospheric mountain retreat offering cool weather, abandoned French colonial buildings, and stunning waterfalls. Great for motorbiking and hiking.",
    photos: [
      "https://picsum.photos/seed/bokor1/1000/800",
      "https://picsum.photos/seed/bokor2/1000/800",
      "https://picsum.photos/seed/bokor3/1000/800"
    ],
    contact: {},
    location: {
      address: "Bokor Mountain, Kampot",
      lat: 10.6253,
      lng: 104.0194,
    },
    tags: ["Adventure", "Nature", "Hiking", "Motorbike"],
    isFeatured: true,
  },
  {
    id: "3",
    name: "Malis Restaurant",
    category: "Restaurants",
    province: "Phnom Penh",
    rating: 4.7,
    reviews: 1800,
    priceRange: "$$$",
    description:
      "Malis was born out of the desire and passion to restore Cambodian cuisine to its former glory and put Cambodia back on the culinary map. Renowned for its Living Cambodian Cuisine.",
    editorialSummary:
      "Master Chef Luu Meng's flagship restaurant offering an elevated take on traditional Khmer recipes in a beautiful courtyard setting.",
    photos: [
      "https://picsum.photos/seed/malis1/1000/800",
      "https://picsum.photos/seed/malis2/1000/800",
      "https://picsum.photos/seed/malis3/1000/800"
    ],
    contact: {
      phone: "+855 15 814 888",
      website: "https://www.malis-restaurant.com/",
    },
    location: {
      address: "136 Norodom Blvd, Phnom Penh",
      lat: 11.5523,
      lng: 104.9287,
    },
    tags: ["Fine Dining", "Khmer Cuisine", "Romantic"],
  },
  {
    id: "4",
    name: "Kep Crab Market",
    category: "Attractions",
    province: "Kep",
    rating: 4.6,
    reviews: 4500,
    priceRange: "$$",
    description:
      "The famous Crab Market in Kep is the place to go for fresh seafood, particularly the local specialty: blue swimmer crabs cooked with fresh Kampot pepper.",
    editorialSummary:
      "A bustling, authentic local market where you can buy fresh crabs straight from the ocean and have them cooked on the spot with world-famous Kampot pepper.",
    photos: [
      "https://picsum.photos/seed/kep1/1000/800",
      "https://picsum.photos/seed/kep2/1000/800",
      "https://picsum.photos/seed/kep3/1000/800"
    ],
    contact: {},
    location: {
      address: "Waterfront, Kep",
      lat: 10.4833,
      lng: 104.2958,
    },
    tags: ["Food", "Local Experience", "Seafood"],
    isFeatured: true,
  },
  {
    id: "5",
    name: "Phare, The Cambodian Circus",
    category: "Events",
    province: "Siem Reap",
    rating: 4.9,
    reviews: 8900,
    priceRange: "$$",
    description:
      "More than just a circus, Phare performers use theater, music, dance and modern circus arts to tell uniquely Cambodian stories; historical, folk and modern.",
    editorialSummary:
      "An exhilarating, high-energy performance that tells Cambodian stories through acrobatics and theater. A fantastic social enterprise supporting local youth.",
    photos: [
      "https://picsum.photos/seed/phare1/1000/800",
      "https://picsum.photos/seed/phare2/1000/800",
      "https://picsum.photos/seed/phare3/1000/800"
    ],
    contact: {
      website: "https://pharecircus.org/",
    },
    location: {
      address: "Phare Circus Ring Road, Siem Reap",
      lat: 13.3486,
      lng: 103.8442,
    },
    tags: ["Family friendly", "Culture", "Entertainment", "Nightlife"],
  },
  {
    id: "6",
    name: "Rosewood Phnom Penh",
    category: "Hotels",
    province: "Phnom Penh",
    rating: 4.8,
    reviews: 2100,
    priceRange: "$$$$",
    description:
      "Occupying the top 14 floors of Vattanac Capital Tower, Rosewood Phnom Penh offers panoramic views of the city and the fabled Mekong River.",
    editorialSummary:
      "Ultra-luxury high above the capital. Features the iconic Sora Skybar, impeccable service, and the best views in Phnom Penh.",
    photos: [
      "https://picsum.photos/seed/rosewood1/1000/800",
      "https://picsum.photos/seed/rosewood2/1000/800",
      "https://picsum.photos/seed/rosewood3/1000/800"
    ],
    contact: {
      website: "https://www.rosewoodhotels.com/en/phnom-penh",
    },
    location: {
      address: "Vattanac Capital Tower, 66 Monivong Blvd, Phnom Penh",
      lat: 11.5732,
      lng: 104.9213,
    },
    tags: ["Luxury", "City View", "Spa", "Skybar"],
  },
  {
    id: "7",
    name: "Mondulkiri Elephant Sanctuary",
    category: "Activities",
    province: "Mondulkiri",
    rating: 4.8,
    reviews: 1500,
    priceRange: "$$$",
    description:
      "An ethical elephant sanctuary where visitors can observe and walk with elephants in their natural habitat. No riding allowed.",
    editorialSummary:
      "A truly ethical wildlife experience in the lush jungles of eastern Cambodia. Support conservation while getting close to these gentle giants.",
    photos: [
      "https://picsum.photos/seed/elephant1/1000/800",
      "https://picsum.photos/seed/elephant2/1000/800",
      "https://picsum.photos/seed/elephant3/1000/800"
    ],
    contact: {
      website: "https://mondulkirisanctuary.org/",
    },
    location: {
      address: "Sen Monorom, Mondulkiri",
      lat: 12.4558,
      lng: 107.1881,
    },
    tags: ["Adventure", "Nature", "Wildlife", "Ethical"],
    isFeatured: true,
  },
  // --- ADDITIONAL HOTELS ---
  {
    id: "h-sr-1",
    name: "Amansara Siem Reap",
    category: "Hotels",
    province: "Siem Reap",
    rating: 4.9,
    reviews: 320,
    priceRange: "$$$$",
    description: "Amansara is a luxurious sanctuary set in the former royal guest villa of King Norodom Sihanouk. It offers a tranquil garden setting, two swimming pools, and access to private tailored temple tours.",
    editorialSummary: "A royal retreat of pure elegance. Former guest villa of the King, offering an ultra-exclusive base for temple exploration.",
    photos: ["https://picsum.photos/seed/amansara/1000/800"],
    contact: { website: "https://www.aman.com/resorts/amansara" },
    location: { address: "Road to Angkor, Siem Reap", lat: 13.3697, lng: 103.8598 },
    tags: ["Luxury", "Heritage", "Private Pool", "Spa"]
  },
  {
    id: "h-sr-2",
    name: "Shinta Mani Angkor",
    category: "Hotels",
    province: "Siem Reap",
    rating: 4.7,
    reviews: 580,
    priceRange: "$$$",
    description: "Designed by acclaimed architect Bill Bensley, Shinta Mani Angkor is an upscale boutique hotel in the French Quarter of Siem Reap. It blends bold contemporary design with traditional Khmer accents.",
    editorialSummary: "Bill Bensley's design masterpiece. Bold styling, exceptional hospitality, and a direct positive impact on the local community.",
    photos: ["https://picsum.photos/seed/shintamani/1000/800"],
    contact: { website: "https://www.shintamani.com/" },
    location: { address: "Junction of Oum Khun St, Siem Reap", lat: 13.3638, lng: 103.8569 },
    tags: ["Boutique", "Design", "Artistic", "Pool"]
  },
  {
    id: "h-sr-3",
    name: "FCC Angkor by Avani",
    category: "Hotels",
    province: "Siem Reap",
    rating: 4.6,
    reviews: 940,
    priceRange: "$$",
    description: "Centrally located along the Siem Reap River, the former Foreign Correspondents' Club has been restored as an elegant, historical boutique hotel with a vibrant social scene.",
    editorialSummary: "Historic gathering spot turned chic riverside hotel. Ideal base for central exploration and relaxed dining.",
    photos: ["https://picsum.photos/seed/fccangkor/1000/800"],
    contact: { website: "https://www.avanihotels.com/en/fcc-angkor-siem-reap" },
    location: { address: "Pokambor Ave, Siem Reap", lat: 13.3625, lng: 103.8583 },
    tags: ["Riverside", "Historical", "Social Hub", "Boutique"]
  },
  {
    id: "h-pp-1",
    name: "Raffles Hotel Le Royal",
    category: "Hotels",
    province: "Phnom Penh",
    rating: 4.8,
    reviews: 1450,
    priceRange: "$$$$",
    description: "Phnom Penh's premier grand historic hotel, Le Royal has welcomed royalty, writers, and celebrities since 1929. Features lush gardens, two classic pools, and the legendary Elephant Bar.",
    editorialSummary: "The grand dame of Cambodian luxury. Unmatched colonial charm and home to the legendary Elephant Bar.",
    photos: ["https://picsum.photos/seed/rafflespp/1000/800"],
    contact: { website: "https://www.raffles.com/phnom-penh/" },
    location: { address: "92 Rukhak Vithei Daun Penh, Phnom Penh", lat: 11.5750, lng: 104.9181 },
    tags: ["Colonial", "Luxury", "Historic", "Bar"]
  },
  {
    id: "h-kp-1",
    name: "Amber Kampot Resort",
    category: "Hotels",
    province: "Kampot",
    rating: 4.8,
    reviews: 180,
    priceRange: "$$$$",
    description: "A luxury pool-villa resort nestled on the banks of the Kampot River. Designed to blend modern minimalism with tropical tranquility, offering private plunge pools and sunset boat tours.",
    editorialSummary: "Riverside luxury at its finest. Private pool villas overlooking the water with absolute tranquility.",
    photos: ["https://picsum.photos/seed/amberkampot/1000/800"],
    contact: { website: "https://amber-resort.com/kampot" },
    location: { address: "Kampong Kandal, Kampot", lat: 10.6015, lng: 104.1672 },
    tags: ["Riverside", "Villas", "Private Pool", "Luxury"]
  },
  // --- ADDITIONAL RESTAURANTS ---
  {
    id: "r-sr-1",
    name: "Cuisine Wat Damnak",
    category: "Restaurants",
    province: "Siem Reap",
    rating: 4.9,
    reviews: 1120,
    priceRange: "$$$$",
    description: "The first Cambodian restaurant to be named in Asia's 50 Best Restaurants, Wat Damnak serves modern, creative Khmer cuisine curated by chef Joannès Rivière using strictly local seasonal ingredients.",
    editorialSummary: "A culinary pilgrimage. Exquisite seasonal tasting menus that elevate local ingredients to fine-art gastronomy.",
    photos: ["https://picsum.photos/seed/watdamnak/1000/800"],
    contact: { website: "https://www.cuisinewatdamnak.com/" },
    location: { address: "Wat Damnak Market Street, Siem Reap", lat: 13.3528, lng: 103.8589 },
    tags: ["Fine Dining", "Modern Khmer", "Tasting Menu"]
  },
  {
    id: "r-sr-2",
    name: "Chanrey Tree",
    category: "Restaurants",
    province: "Siem Reap",
    rating: 4.7,
    reviews: 1650,
    priceRange: "$$",
    description: "Set in a beautiful traditional wooden house alongside the Siem Reap River, Chanrey Tree offers authentic, refined countryside Khmer recipes in a lush, contemporary garden setting.",
    editorialSummary: "Refined traditional flavors by the river. Superb hospitality and classical country recipes cooked to perfection.",
    photos: ["https://picsum.photos/seed/chanreytree/1000/800"],
    contact: { website: "http://www.chanreytree.com/" },
    location: { address: "Pokambor Ave, Siem Reap", lat: 13.3614, lng: 103.8587 },
    tags: ["Riverside", "Traditional Khmer", "Garden"]
  },
  {
    id: "r-pp-1",
    name: "Romdeng Restaurant",
    category: "Restaurants",
    province: "Phnom Penh",
    rating: 4.6,
    reviews: 2300,
    priceRange: "$$",
    description: "Romdeng serves traditional Cambodian cuisine ranging from classic curries to regional specialties like crispy tarantula, run by Friends-International to train former street youth.",
    editorialSummary: "Dining with a cause. Delicious, authentic regional recipes (including crispy tarantula) supporting hospitality training for local youth.",
    photos: ["https://picsum.photos/seed/romdeng/1000/800"],
    contact: { website: "https://friends-international.org/" },
    location: { address: "74 Street 174, Phnom Penh", lat: 11.5654, lng: 104.9221 },
    tags: ["Social Enterprise", "Local Food", "Courtyard"]
  },
  {
    id: "r-kp-1",
    name: "Atelier Kampot",
    category: "Restaurants",
    province: "Kampot",
    rating: 4.7,
    reviews: 310,
    priceRange: "$$$",
    description: "Located on the Kampot riverfront in a restored 1940s French colonial trading house, Atelier serves gourmet French-Khmer fusion dishes celebrating local Kampot pepper.",
    editorialSummary: "Colonial chic and culinary brilliance. Elegant fusion dishes centered around Kampot's world-famous pepper.",
    photos: ["https://picsum.photos/seed/atelierkp/1000/800"],
    contact: { website: "https://www.facebook.com/atelierkampot/" },
    location: { address: "Riverfront Road, Kampot", lat: 10.6083, lng: 104.1805 },
    tags: ["Fusion", "Historic Setting", "Riverfront", "Pepper"]
  },
  // --- ADDITIONAL ATTRACTIONS ---
  {
    id: "a-sr-1",
    name: "Ta Prohm (Tomb Raider Temple)",
    category: "Attractions",
    province: "Siem Reap",
    rating: 4.8,
    reviews: 9800,
    priceRange: "$$",
    description: "Ta Prohm is the modern name of the temple at Angkor, built in the late 12th and early 13th centuries. It is famous for the giant tree roots growing out of the crumbling stone ruins.",
    editorialSummary: "Nature reclaiming history. An awe-inspiring temple where massive silk-cotton trees hold stone blocks in a centuries-old grip.",
    photos: ["https://picsum.photos/seed/taprohm/1000/800"],
    contact: {},
    location: { address: "Angkor Archaeological Park, Siem Reap", lat: 13.4348, lng: 103.8893 },
    tags: ["History", "Nature", "Iconic", "Photography"]
  },
  {
    id: "a-sr-2",
    name: "Banteay Srei (Citadel of Women)",
    category: "Attractions",
    province: "Siem Reap",
    rating: 4.8,
    reviews: 5400,
    priceRange: "$$",
    description: "A 10th-century Hindu temple dedicated to Shiva, built of red sandstone with extremely detailed, miniature carvings that are considered the finest in Angkorian art.",
    editorialSummary: "Jewel of Angkorian art. Intricate, miniature pink-sandstone carvings that have stood the test of time.",
    photos: ["https://picsum.photos/seed/banteaysrei/1000/800"],
    contact: {},
    location: { address: "Banteay Srei District, Siem Reap", lat: 13.5989, lng: 103.9631 },
    tags: ["History", "Artistry", "Pink Sandstone"]
  },
  {
    id: "a-pp-1",
    name: "The Royal Palace & Silver Pagoda",
    category: "Attractions",
    province: "Phnom Penh",
    rating: 4.7,
    reviews: 6200,
    priceRange: "$$",
    description: "The Royal Palace is a complex of buildings which serves as the royal residence of the King of Cambodia. It features stunning Khmer architecture and the adjoining Silver Pagoda floor containing 5,000 silver tiles.",
    editorialSummary: "The golden spires of the capital. Traditional Khmer royal architecture featuring a floor paved in pure silver.",
    photos: ["https://picsum.photos/seed/royalpalace/1000/800"],
    contact: {},
    location: { address: "Sothearos Blvd, Phnom Penh", lat: 11.5638, lng: 104.9311 },
    tags: ["Royal", "Architecture", "Culture", "Museum"]
  },
  {
    id: "a-kp-1",
    name: "La Plantation Pepper Farm",
    category: "Attractions",
    province: "Kampot",
    rating: 4.8,
    reviews: 2100,
    priceRange: "$",
    description: "An organic pepper farm situated in the hills overlooking Secret Lake. Visitors receive a free tasting and tour explaining the history and cultivation of world-renowned Kampot Pepper.",
    editorialSummary: "A sensory journey into spice. Guided tours of organic pepper fields with an incredible tasting experience.",
    photos: ["https://picsum.photos/seed/laplantation/1000/800"],
    contact: { website: "https://kampotpepper.la/" },
    location: { address: "Bosjheng, Kampot", lat: 10.6483, lng: 104.2831 },
    tags: ["Organic Farm", "Tasting", "Scenery"]
  }
];

export const culturalTips: CulturalTip[] = [
  {
    id: "tip-1",
    title: "The Sampeah",
    category: "Etiquette",
    content: "The traditional way to greet in Cambodia is the Sampeah. Place your palms together like a prayer at chest level and bow slightly. The higher the hands, the more respect is shown.",
    icon: "🙏"
  },
  {
    id: "tip-2",
    title: "Temple Dress Code",
    category: "Dress Code",
    content: "When visiting temples like Angkor Wat, ensure your shoulders and knees are covered. Avoid wearing revealing clothing as a sign of respect for the sacred sites.",
    icon: "👕"
  },
  {
    id: "tip-3",
    title: "Remove Shoes",
    category: "Etiquette",
    content: "Always remove your shoes before entering a Cambodian home or a pagoda (temple). You will often see a pile of shoes outside the entrance.",
    icon: "👟"
  },
  {
    id: "tip-4",
    title: "Head and Feet",
    category: "Customs",
    content: "The head is considered the most sacred part of the body, while the feet are the lowest. Avoid touching someone's head and never point your feet at people or sacred objects.",
    icon: "👤"
  }
];

export const provinces: Province[] = [
  "Siem Reap",
  "Phnom Penh",
  "Kampot",
  "Kep",
  "Sihanoukville",
  "Mondulkiri",
  "Battambang",
];

export const categories: { name: Category; icon: string }[] = [
  { name: "Tours", icon: "🗺️" },
  { name: "Attractions", icon: "🏛️" },
  { name: "Restaurants", icon: "🍜" },
  { name: "Hotels", icon: "🏨" },
  { name: "Activities", icon: "🚣" },
  { name: "Events", icon: "🎭" },
];

export const mockTourGuides: TourGuide[] = [
  {
    id: "g-sr-1",
    name: "Sopheap Khorn",
    avatar: "👨‍💼",
    rating: 4.9,
    languages: ["Khmer", "English", "French"],
    pricePerDay: 45,
    bio: "Sopheap has been guiding travelers through Angkor Archaeological Park for over 10 years. He is deeply passionate about Khmer cosmology and structural architecture.",
    province: "Siem Reap"
  },
  {
    id: "g-sr-2",
    name: "Chantra Sam",
    avatar: "👩‍💼",
    rating: 4.8,
    languages: ["Khmer", "English", "Japanese"],
    pricePerDay: 40,
    bio: "Chantra specializes in historical folklore, local community life, and hidden photography spots around outer Siem Reap temples.",
    province: "Siem Reap"
  },
  {
    id: "g-pp-1",
    name: "Vannak Meas",
    avatar: "👨‍🏫",
    rating: 4.9,
    languages: ["Khmer", "English"],
    pricePerDay: 35,
    bio: "A history graduate from Royal University of Phnom Penh, Vannak specializes in the colonial heritage, modern history, and culinary scenes of the capital.",
    province: "Phnom Penh"
  },
  {
    id: "g-kp-1",
    name: "Sothy Nguon",
    avatar: "👨‍🌾",
    rating: 4.9,
    languages: ["Khmer", "English", "German"],
    pricePerDay: 30,
    bio: "Born and raised in Kampot, Sothy knows every river path and spice trail. He is an expert in ecological hikes and organic pepper farming history.",
    province: "Kampot"
  }
];

export const mockTourPackages: TourPackage[] = [
  {
    id: "tour-sr-1",
    name: "Angkor Heritage & Mystical Spires",
    description: "An immersive journey into the sacred heart of the Khmer Empire. This curated itinerary covers the majestic Angkor Wat at sunrise, the giant root-strangled walls of Ta Prohm, and the exquisitely detailed carvings of Banteay Srei, complete with upscale riverside stays and world-class Living Cambodian Cuisine.",
    editorialSummary: "The ultimate Siem Reap immersion. A curated blend of ancient temple exploration, luxury stays, and premium dining.",
    province: "Siem Reap",
    rating: 4.9,
    reviews: 420,
    priceRange: "$$$",
    basePrice: 299,
    photos: ["https://picsum.photos/seed/angkor1/1000/800", "https://picsum.photos/seed/taprohm/1000/800"],
    durationDays: 3,
    defaultHotels: ["h-sr-2"], // Shinta Mani
    defaultAttractions: ["1", "a-sr-1", "a-sr-2"], // Angkor Wat, Ta Prohm, Banteay Srei
    defaultRestaurants: ["r-sr-2", "r-sr-1"], // Chanrey Tree, Wat Damnak
    defaultGuides: ["g-sr-1"]
  },
  {
    id: "tour-pp-1",
    name: "Capital Heritage & Riversides",
    description: "Explore the elegant meeting point of traditional culture and modern design. Highlights include walking tours of the Royal Palace and Silver Pagoda, exploring national artifacts, dining at legendary social enterprise restaurants, and sunset cruises along the Mekong and Tonle Sap rivers.",
    editorialSummary: "A refined cultural dive into the Pearl of Asia. Elegant palaces, historic streets, and sophisticated dining.",
    province: "Phnom Penh",
    rating: 4.7,
    reviews: 155,
    priceRange: "$$$",
    basePrice: 189,
    photos: ["https://picsum.photos/seed/royalpalace/1000/800", "https://picsum.photos/seed/malis1/1000/800"],
    durationDays: 2,
    defaultHotels: ["6"], // Rosewood
    defaultAttractions: ["a-pp-1"], // Royal Palace
    defaultRestaurants: ["3", "r-pp-1"], // Malis, Romdeng
    defaultGuides: ["g-pp-1"]
  },
  {
    id: "tour-kp-1",
    name: "Pepper Plains & Coastal Flavors",
    description: "A refreshing sensory getaway to the southern coast. Visit organic pepper plantations, climb Bokor Mountain, eat fresh blue swimmer crabs seasoned with Kampot pepper right by the ocean, and relax at a luxurious riverfront pool villa.",
    editorialSummary: "A serene coastal escape. The perfect combination of fresh seafood, mountain air, and riverside luxury.",
    province: "Kampot",
    rating: 4.8,
    reviews: 98,
    priceRange: "$$$",
    basePrice: 249,
    photos: ["https://picsum.photos/seed/laplantation/1000/800", "https://picsum.photos/seed/bokor1/1000/800"],
    durationDays: 2,
    defaultHotels: ["h-kp-1"], // Amber Kampot
    defaultAttractions: ["2", "a-kp-1"], // Bokor, La Plantation
    defaultRestaurants: ["r-kp-1", "4"], // Atelier, Kep Crab Market
    defaultGuides: ["g-kp-1"]
  }
];
