export const hotelContact = {
  name: "The Brigadier House",
  tagline: "Business Hotel & Luxury Stay",
  address: "Bareilly–Nainital Road, Behind Bajrang Lifestyle, Civil Lines, Bhotia Parao, Haldwani, Uttarakhand 263139",
  phone: "086862 82834",
  phoneLink: "tel:+918686282834",
  whatsapp: "+918686282834",
  whatsappLink: "https://wa.me/918686282834?text=Hello,%20I%20would%20like%20to%20enquire%20about%20booking%20a%20stay.",
  email: "stay@thebrigadierhouse.com",
  checkIn: "1:00 PM",
  checkOut: "11:00 AM",
  googleMapsLink: "https://maps.google.com/?q=The+Brigadier+House+Bareilly-Nainital+Road+Haldwani+Uttarakhand"
};

export const verifiedAmenities = [
  { id: "wifi", name: "Free High-Speed Wi-Fi", description: "Stay connected throughout the property." },
  { id: "breakfast", name: "Complimentary Breakfast", description: "A delicious variety of morning favourites." },
  { id: "parking", name: "Free Private Parking", description: "Secure, on-site parking for all guests." },
  { id: "pool", name: "Outdoor Swimming Pool", description: "A refreshing escape in a beautiful garden setting." },
  { id: "ac", name: "Air Conditioning", description: "Individually controlled climate comfort in all rooms." },
  { id: "accessible", name: "Accessible Facilities", description: "Thoughtful layouts for ease of access." }
];

export const rooms = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    description: "Thoughtfully designed for corporate travellers and couples. Features elegant wood finishes, comfortable bedding, and writing desk.",
    size: "280 sq. ft.",
    capacity: "2 Adults",
    pricePlaceholder: "₹3,499",
    image: "/images/deluxe_room.jpg",
    amenities: ["Air Conditioning", "Free Wi-Fi", "Writing Desk", "Flat-screen TV", "Tea/Coffee Maker"]
  },
  {
    id: "executive",
    name: "Executive Room",
    description: "Spacious layout offering added comfort and luxury. Ideal for extended business visits or a relaxing weekend getaway.",
    size: "340 sq. ft.",
    capacity: "2 Adults + 1 Child",
    pricePlaceholder: "₹4,299",
    image: "/images/deluxe_room.jpg", // Using deluxe_room.jpg as template
    amenities: ["Air Conditioning", "Free Wi-Fi", "Lounge Chair", "Mini Fridge", "Premium Toiletries"]
  },
  {
    id: "premium",
    name: "Premium Room",
    description: "Refined heritage-inspired styling with expansive views. Includes premium bedding, spacious bathrooms, and sitting area.",
    size: "400 sq. ft.",
    capacity: "3 Adults",
    pricePlaceholder: "₹4,999",
    image: "/images/deluxe_room.jpg",
    amenities: ["Air Conditioning", "Free Wi-Fi", "Sofa Seating", "In-room Safe", "Complimentary Fruit Basket"]
  },
  {
    id: "suite",
    name: "The Brigadier Suite",
    description: "Our signature luxury experience. Features a separate living room, plush heritage-style furnishings, and premium personalized service.",
    size: "550 sq. ft.",
    capacity: "3 Adults or 2 Adults + 2 Children",
    pricePlaceholder: "₹6,999",
    image: "/images/deluxe_room.jpg",
    amenities: ["Separate Living Area", "Heritage Decor", "Free Wi-Fi", "Premium Bath", "In-room Dining Support"]
  }
];

export const diningExperiences = [
  {
    id: "breakfast",
    name: "Morning Buffet",
    description: "Start your day with a rich spread of local Kumaoni delicacies and global favorites, prepared fresh daily.",
    image: "/images/dining_dining.jpg"
  },
  {
    id: "allday",
    name: "All-Day Dining",
    description: "Tastefully curated multi-cuisine menu highlighting local flavours, prepared by our skilled hospitality chefs.",
    image: "/images/dining_dining.jpg"
  },
  {
    id: "local",
    name: "Kumaoni Specialties",
    description: "Discover the authentic taste of Uttarakhand through traditional spices, locally-sourced lentils, and unique breads.",
    image: "/images/dining_dining.jpg"
  }
];

export const regionalExperiences = [
  {
    id: "nainital",
    title: "Nainital Lake City",
    description: "Explore the historic hill station, its scenic lake, and colonial heritage. Located a scenic drive away from Haldwani.",
    image: "/images/kumaon_landscape.jpg"
  },
  {
    id: "kumaon",
    title: "Kumaon Mountains",
    description: "Discover the pristine landscapes, mist-shrouded valleys, and traditional hill culture of Uttarakhand.",
    image: "/images/kumaon_landscape.jpg"
  },
  {
    id: "business",
    title: "Gateway Connection",
    description: "The Brigadier House offers a refined retreat that keeps you conveniently connected to Haldwani's commercial core.",
    image: "/images/hero_hotel.jpg"
  }
];

export const galleryCategories = ["All", "Property", "Rooms", "Dining", "Experiences", "Pool"];

export const galleryItems = [
  { id: 1, category: "Property", image: "/images/hero_hotel.jpg", caption: "The elegant heritage facade of The Brigadier House at dusk." },
  { id: 2, category: "Rooms", image: "/images/deluxe_room.jpg", caption: "Premium interiors and warm wooden paneling in our Deluxe Room." },
  { id: 3, category: "Dining", image: "/images/dining_dining.jpg", caption: "Fine dining ambiance with traditional Indian hospitality touches." },
  { id: 4, category: "Experiences", image: "/images/kumaon_landscape.jpg", caption: "Breathtaking mountain views of Kumaon hills near Nainital." },
  { id: 5, category: "Pool", image: "/images/swimming_pool.jpg", caption: "Our refreshing outdoor swimming pool reflecting warm evening light." },
  { id: 6, category: "Property", image: "/images/hero_hotel.jpg", caption: "Lush green manicured gardens welcoming you to Haldwani." },
  { id: 7, category: "Rooms", image: "/images/deluxe_room.jpg", caption: "Spacious layout designed for comfortable stays." },
  { id: 8, category: "Dining", image: "/images/dining_dining.jpg", caption: "Delicious multi-cuisine options prepared fresh by our chefs." }
];

export const testimonials = [
  {
    id: 1,
    rating: 5,
    text: "Beautiful property, comfortable rooms, and wonderful hospitality. The food was absolutely delicious and had a great variety. The staff were cooperative and attentive.",
    author: "Amit Sharma",
    stayDate: "July 2026",
    role: "Business Traveller"
  },
  {
    id: 2,
    rating: 5,
    text: "A true gem in Haldwani. Clean, spacious rooms and excellent heritage-like ambiance. It's the perfect gateway to Kumaon hills. Highly recommended!",
    author: "Priya Rawat",
    stayDate: "June 2026",
    role: "Family Getaway"
  },
  {
    id: 3,
    rating: 5,
    text: "We had a wonderful stay. The service is prompt and warm. The outdoor pool is well-maintained, and the garden is extremely peaceful. Will definitely return.",
    author: "Rohan Verma",
    stayDate: "May 2026",
    role: "Leisure Guest"
  }
];

export const specialOffers = [
  {
    id: "weekend",
    name: "Kumaon Gateway Retreat",
    tagline: "Weekend Escape Template",
    description: "Unwind with complimentary breakfast, garden pool access, and late check-out. Customize pricing in templates.",
    actionText: "View Details"
  },
  {
    id: "business",
    name: "Corporate Executive Comfort",
    tagline: "Business Stay Template",
    description: "Designed for professionals. Includes high-speed Wi-Fi, writing desk amenities, and express laundry services.",
    actionText: "View Details"
  },
  {
    id: "family",
    name: "Family Heritage Staycation",
    tagline: "Family Getaway Template",
    description: "Enjoy spacious room options, child-friendly dining choices, and a private heritage story tour.",
    actionText: "View Details"
  }
];
