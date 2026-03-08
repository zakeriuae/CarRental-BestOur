export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  trim: string;
  image: string;
  seats: number;
  transmission: "Automatic" | "Manual";
  fuel: "Petrol" | "Diesel" | "Electric" | "Hybrid";
  bodyType: "Sedan" | "SUV" | "Hatchback" | "Coupe" | "Sports";
  category: "Budget" | "Comfort+" | "Luxury" | "Sports";
  highlights: string[];
  priceMonthly: number;
  priceDaily: number;
  originalPriceMonthly?: number;
  originalPriceDaily?: number;
  features: string[];
  available: boolean;
}

export interface PromoBanner {
  id: string;
  title: string;
  subtitle: string;
  discount: string;
  bgColor: string;
}

export const promoBanners: PromoBanner[] = [
  {
    id: "1",
    title: "Ramadan Special",
    subtitle: "Get up to 30% off on monthly rentals",
    discount: "30% OFF",
    bgColor: "from-[hsl(252,60%,52%)] to-[hsl(220,80%,56%)]",
  },
  {
    id: "2",
    title: "Weekend Getaway",
    subtitle: "Daily rentals from AED 99/day",
    discount: "FROM AED 99",
    bgColor: "from-[hsl(220,80%,56%)] to-[hsl(270,60%,50%)]",
  },
  {
    id: "3",
    title: "SUV Season",
    subtitle: "Explore the desert in style",
    discount: "20% OFF",
    bgColor: "from-[hsl(270,50%,45%)] to-[hsl(252,60%,52%)]",
  },
];

export const cars: Car[] = [
  {
    id: "1",
    make: "Toyota",
    model: "Camry",
    year: 2024,
    trim: "SE",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=250&fit=crop",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    bodyType: "Sedan",
    category: "Comfort+",
    highlights: ["Apple CarPlay", "Cruise Control"],
    priceMonthly: 2200,
    priceDaily: 120,
    originalPriceMonthly: 2800,
    originalPriceDaily: 150,
    features: ["Apple CarPlay", "Android Auto", "Cruise Control", "Rear Camera", "Bluetooth", "USB Charging", "Keyless Entry", "Push Start", "Lane Assist", "Auto Climate"],
    available: true,
  },
  {
    id: "2",
    make: "Nissan",
    model: "Patrol",
    year: 2024,
    trim: "V8 Platinum",
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=400&h=250&fit=crop",
    seats: 8,
    transmission: "Automatic",
    fuel: "Petrol",
    bodyType: "SUV",
    category: "Luxury",
    highlights: ["V8 Engine", "4WD"],
    priceMonthly: 5500,
    priceDaily: 350,
    features: ["V8 Engine", "4WD", "Leather Seats", "Sunroof", "360 Camera", "Cooled Seats", "Navigation", "Bose Audio", "Power Tailgate", "Adaptive Cruise"],
    available: true,
  },
  {
    id: "3",
    make: "Hyundai",
    model: "Accent",
    year: 2024,
    trim: "GL",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&h=250&fit=crop",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    bodyType: "Sedan",
    category: "Budget",
    highlights: ["Fuel Efficient", "Compact"],
    priceMonthly: 1400,
    priceDaily: 75,
    originalPriceMonthly: 1700,
    features: ["Bluetooth", "USB Charging", "Rear Camera", "ABS", "Airbags", "Power Windows"],
    available: true,
  },
  {
    id: "4",
    make: "BMW",
    model: "X5",
    year: 2024,
    trim: "xDrive40i",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=250&fit=crop",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    bodyType: "SUV",
    category: "Luxury",
    highlights: ["M Sport", "Panoramic Roof"],
    priceMonthly: 6800,
    priceDaily: 450,
    originalPriceDaily: 550,
    features: ["M Sport Package", "Panoramic Roof", "Harman Kardon Audio", "Head-Up Display", "Gesture Control", "Wireless Charging", "Apple CarPlay", "Ambient Lighting", "360 Camera", "Adaptive Suspension"],
    available: true,
  },
  {
    id: "5",
    make: "Kia",
    model: "Sportage",
    year: 2024,
    trim: "LX",
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=400&h=250&fit=crop",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    bodyType: "SUV",
    category: "Comfort+",
    highlights: ["Panoramic Display", "AWD"],
    priceMonthly: 2800,
    priceDaily: 160,
    originalPriceMonthly: 3200,
    originalPriceDaily: 190,
    features: ["Panoramic Display", "AWD", "Apple CarPlay", "Android Auto", "Rear Camera", "Blind Spot Monitor", "Lane Keep Assist", "Smart Key"],
    available: true,
  },
  {
    id: "6",
    make: "Ford",
    model: "Mustang",
    year: 2024,
    trim: "GT",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=250&fit=crop",
    seats: 4,
    transmission: "Automatic",
    fuel: "Petrol",
    bodyType: "Sports",
    category: "Sports",
    highlights: ["V8 5.0L", "Track Mode"],
    priceMonthly: 7500,
    priceDaily: 500,
    originalPriceMonthly: 9000,
    originalPriceDaily: 650,
    features: ["V8 5.0L Engine", "Track Mode", "Launch Control", "Recaro Seats", "Digital Cluster", "B&O Audio", "MagneRide Suspension", "Performance Exhaust"],
    available: true,
  },
  {
    id: "7",
    make: "Toyota",
    model: "Yaris",
    year: 2024,
    trim: "SE",
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&h=250&fit=crop",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    bodyType: "Hatchback",
    category: "Budget",
    highlights: ["Fuel Efficient"],
    priceMonthly: 1200,
    priceDaily: 65,
    features: ["Bluetooth", "USB", "Rear Camera", "ABS", "Airbags", "Power Windows", "Central Lock"],
    available: true,
  },
  {
    id: "8",
    make: "Mercedes-Benz",
    model: "C-Class",
    year: 2024,
    trim: "C200",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=250&fit=crop",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    bodyType: "Sedan",
    category: "Luxury",
    highlights: ["AMG Line", "MBUX"],
    priceMonthly: 5200,
    priceDaily: 320,
    features: ["AMG Line", "MBUX System", "Burmester Audio", "Ambient Lighting", "Digital Cluster", "Wireless Charging", "360 Camera", "Sunroof", "Memory Seats", "Auto Parking"],
    available: true,
  },
];

export const categories = [
  { id: "suv", label: "SUVs", icon: "/category-suv.png" },
  { id: "comfort", label: "Comfort+", icon: "/category-comfort.png" },
  { id: "budget", label: "Budget", icon: "/category-budget.png" },
  { id: "sports", label: "Sports", icon: "/category-sports.png" },
] as const;

export const needCategories = [
  { id: "luxury", label: "Luxury", emoji: "👑" },
  { id: "economy", label: "Economy", emoji: "💰" },
  { id: "family", label: "Family", emoji: "👨‍👩‍👧‍👦" },
  { id: "business", label: "Business", emoji: "💼" },
] as const;

export const faqData = [
  {
    category: "Accidents",
    questions: [
      { q: "What should I do if I'm involved in an accident?", a: "Contact our 24/7 emergency line immediately. Do not move the vehicle unless it's a hazard. Take photos and exchange details with the other party. Our roadside assistance will be dispatched right away." },
      { q: "Am I covered if the accident is my fault?", a: "Yes, our comprehensive insurance covers accidents. However, there may be an excess fee depending on the severity. Contact us for full details on your policy." },
      { q: "What if the car breaks down?", a: "Call our roadside assistance hotline. We'll send help or a replacement vehicle within 60 minutes in most areas." },
    ],
  },
  {
    category: "Booking & Requirements",
    questions: [
      { q: "What documents do I need to rent a car?", a: "You'll need a valid UAE driving license (or international license for tourists), Emirates ID or passport, and a valid credit/debit card." },
      { q: "Can I extend my rental period?", a: "Yes! You can extend your rental through the app or by contacting us at least 24 hours before your return date. Extensions are subject to availability." },
      { q: "Is there a minimum rental period?", a: "Daily rentals have a minimum of 1 day. Monthly rentals have a minimum of 30 days with auto-renewal." },
    ],
  },
  {
    category: "Pricing, Insurance & Fines",
    questions: [
      { q: "Are Salik (toll) charges included?", a: "No, Salik charges are passed on to the renter. You'll receive a detailed statement of all toll charges during your rental period." },
      { q: "What about traffic fines?", a: "Traffic fines are the responsibility of the renter. We charge a processing fee of AED 50 per fine in addition to the fine amount." },
      { q: "Is insurance included in the rental price?", a: "Yes! Comprehensive insurance is included with every booking. This covers collision damage, theft, and third-party liability." },
    ],
  },
];
