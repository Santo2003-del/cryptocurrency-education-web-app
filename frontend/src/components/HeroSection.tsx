import { Search, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import heroPerson from "@/assets/hero-person.png";

const HeroSection = () => {
  return (
    <section className="bg-hero mx-4 md:mx-6 mt-4 rounded-3xl overflow-hidden relative shadow-2xl animate-in fade-in duration-1000 slide-in-from-bottom-4">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 md:px-12 py-16 md:py-24 flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
        <div className="flex-1 max-w-2xl text-center lg:text-left">
          <p className="text-hero-foreground/80 md:text-sm text-xs tracking-widest uppercase font-semibold mb-6 animate-in fade-in slide-in-from-bottom-2 duration-700 delay-150">
            Welcome to CryptoEdu
          </p>
          <h1 className="text-hero-foreground text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            Your Gateway to the<br className="hidden lg:block" />Digital Economy
          </h1>
          <p className="text-hero-foreground/80 text-base md:text-lg mb-10 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-2 duration-700 delay-300">
            Learn the fundamentals of blockchain, master trading psychology, and build a profitable digital portfolio.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            <Link to="/courses" className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-full hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/40 w-full sm:w-auto text-base text-center inline-block">
              Start Learning Now
            </Link>
            <Link to="/courses" className="px-8 py-4 bg-background/10 backdrop-blur-md text-hero-foreground font-bold rounded-full hover:bg-background/20 transition-all hover:scale-105 w-full sm:w-auto text-base border border-white/20 text-center inline-block">
              Explore Curriculum
            </Link>
          </div>
        </div>

        <div className="flex-shrink-0 relative group animate-in zoom-in duration-1000 delay-300">
          <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full -z-10 group-hover:bg-primary/30 transition-colors duration-500" />
          <img
            src={heroPerson}
            alt="Student learning"
            className="w-full max-w-[450px] object-contain drop-shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
