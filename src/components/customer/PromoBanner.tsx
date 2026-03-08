import { useState, useEffect } from "react";
import { promoBanners } from "@/data/mockData";

const PromoBanner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % promoBanners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative mx-4 md:mx-6 lg:mx-8 mt-4">
      <div className="overflow-hidden rounded-xl">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {promoBanners.map((banner) => (
            <div
              key={banner.id}
              className={`min-w-full bg-gradient-to-r ${banner.bgColor} rounded-xl p-5 text-primary-foreground`}
            >
              <span className="inline-block bg-primary-foreground/20 text-xs font-bold px-2 py-1 rounded-full mb-2">
                {banner.discount}
              </span>
              <h3 className="text-lg font-bold mb-1">{banner.title}</h3>
              <p className="text-sm opacity-90">{banner.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-center gap-1.5 mt-3">
        {promoBanners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === current ? "w-6 bg-primary" : "w-1.5 bg-border"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default PromoBanner;
