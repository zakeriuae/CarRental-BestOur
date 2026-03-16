import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
            setTimeout(onComplete, 500); // fade out duration
        }, 2000);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div
            className={`fixed inset-0 z-[99999] bg-background flex flex-col items-center justify-center transition-opacity duration-500 ease-in-out ${loading ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                }`}
        >
            <div className={`flex flex-col items-center transition-transform duration-700 ${loading ? "scale-100 translate-y-0" : "scale-110 -translate-y-4"}`}>
                <img
                    src="/logo.png"
                    alt="BEST OUR CAR RENTAL"
                    className="h-32 md:h-48 w-auto object-contain mb-8 drop-shadow-2xl"
                />
                <div className="flex items-center gap-3 text-primary">
                    <Loader2 className="h-8 w-8 animate-spin" />
                </div>
            </div>
        </div>
    );
};

export default SplashScreen;
