import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ShieldCheck, BadgeDollarSign, Clock } from "lucide-react";
import hero1 from "@/assets/office.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

const slides = [
  {
    image: hero1,
    title: "BEST OUR — Premium Car Rental",
    subtitle: "The easiest way to rent your dream car",
  },
  {
    image: hero2,
    title: "SUV Collection",
    subtitle: "Explore the desert in luxury & style",
  },
  {
    image: hero3,
    title: "Sports & Exotic Cars",
    subtitle: "Feel the speed on coastal roads",
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Safe & Secure",
    desc: "Secure payment & 24/7 support",
    color: "text-emerald-400",
  },
  {
    icon: BadgeDollarSign,
    title: "Best Prices",
    desc: "Direct from owner — save up to 40%",
    color: "text-accent",
  },
  {
    icon: Clock,
    title: "Instant Booking",
    desc: "Book in minutes, pick up same day",
    color: "text-primary",
  },
];

const PromoBanner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
    <div className="mx-4 md:mx-6 lg:mx-8 mt-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Feature Cards - Left Side (Desktop) */}
        <div className="hidden lg:flex flex-col gap-3 order-1">
          {features.map((feat, i) => (
            <div
              key={i}
              className="flex-1 glass rounded-2xl p-4 flex items-start gap-3 hover:scale-[1.02] transition-transform duration-300"
            >
              <div className={`p-2.5 rounded-xl bg-primary/10 ${feat.color}`}>
                <feat.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-foreground text-sm">{feat.title}</h3>
                <p className="text-muted-foreground text-xs mt-0.5 leading-relaxed">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Image Carousel - Right Side */}
        <div className="lg:col-span-2 order-0 lg:order-2 relative rounded-2xl overflow-hidden group h-[250px] sm:h-[300px] lg:h-[360px]">
          {/* Floating Logo Top Left */}
          <div className="absolute top-4 left-4 z-20 drop-shadow-xl bg-white/10 rounded-xl p-1 backdrop-blur-sm">
            <img src="/logo.png" alt="BEST OUR" className="h-16 w-20 md:h-20 md:w-24 object-contain" />
          </div>
          <div
            className="flex h-full transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {slides.map((slide, i) => (
              <div key={i} className="min-w-full h-full relative">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/30 to-transparent" />
                <div className="absolute bottom-0 right-0 p-5 sm:p-8 text-right max-w-md">
                  <h2 className="text-lg sm:text-2xl font-extrabold text-white drop-shadow-lg">
                    {slide.title}
                  </h2>
                  <p className="text-white/80 text-xs sm:text-sm mt-1 drop-shadow">
                    {slide.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all ${i === current ? "w-6 bg-white" : "w-1.5 bg-white/50"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Feature Cards - 3 in one row */}
      <div className="grid grid-cols-3 gap-2 mt-3 lg:hidden">
        {features.map((feat, i) => (
          <div
            key={i}
            className="glass rounded-xl p-2.5 flex flex-col items-center text-center gap-1.5"
          >
            <div className={`p-1.5 rounded-lg bg-primary/10 ${feat.color}`}>
              <feat.icon className="h-4 w-4" />
            </div>
            <h3 className="font-bold text-foreground text-[10px] leading-tight">{feat.title}</h3>
            <p className="text-muted-foreground text-[8px] leading-tight hidden sm:block">{feat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PromoBanner;
