import { Moon, Star, Sparkles } from "lucide-react";

const RamadanBanner = () => {
  return (
    <div className="mx-4 md:mx-6 lg:mx-8 mt-4">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[hsl(270,50%,18%)] via-[hsl(252,60%,22%)] to-[hsl(220,60%,20%)] p-5 sm:p-7">
        {/* Decorative elements */}
        <div className="absolute top-2 right-8 text-amber-400/30">
          <Moon className="h-16 w-16 sm:h-24 sm:w-24" />
        </div>
        <div className="absolute top-4 right-36 text-amber-300/20">
          <Star className="h-6 w-6" fill="currentColor" />
        </div>
        <div className="absolute bottom-3 right-20 text-amber-300/15">
          <Star className="h-4 w-4" fill="currentColor" />
        </div>
        <div className="absolute top-6 right-52 text-amber-200/10">
          <Sparkles className="h-5 w-5" />
        </div>

        {/* Ornamental border pattern */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />

        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-400/15 border border-amber-400/20">
              <Moon className="h-6 w-6 text-amber-400" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-white">
                🌙 Ramadan Kareem
              </h3>
              <p className="text-amber-200/80 text-xs sm:text-sm mt-0.5">
                Enjoy up to <span className="text-amber-400 font-bold">30% OFF</span> on monthly rentals during the holy month
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/+971507158137"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto shrink-0 bg-amber-400 hover:bg-amber-300 text-[hsl(252,60%,15%)] text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-amber-400/20"
          >
            Book Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default RamadanBanner;
