import { BookOpen, ChevronRight } from "lucide-react";

const NewsletterSection = () => {
  return (
    <section className="py-24 px-6 mb-12">
      <div className="container mx-auto">
        <div className="bg-hero rounded-3xl px-6 md:px-16 py-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 z-0 opacity-10">
            <img src="https://images.unsplash.com/photo-1639762681057-408e52192e55?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Blockchain Background" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-hero via-hero/60 to-transparent" />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto">
            <BookOpen className="w-12 h-12 text-primary mx-auto mb-8 opacity-90 drop-shadow-lg" />
            <h2 className="text-3xl md:text-5xl font-bold text-hero-foreground mb-6">
              Our Vision
            </h2>
            <p className="text-lg md:text-2xl text-hero-foreground/90 leading-relaxed mb-16 italic font-medium max-w-3xl mx-auto">
              "To educate people about cryptocurrency and help them participate responsibly, safely, and profitably in the digital economy."
            </p>

            <div className="p-8 md:p-12 bg-background/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl hover:scale-[1.02] transition-transform duration-500 relative overflow-hidden group max-w-2xl mx-auto">
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/40 transition-colors duration-500" />
              <h3 className="text-2xl md:text-3xl font-bold text-hero-foreground mb-4 relative z-10">Ready to Start Your Journey?</h3>
              <p className="text-hero-foreground/80 mb-8 text-base md:text-lg relative z-10 max-w-md mx-auto">Join the Master Program today and secure your financial future in the digital age.</p>
              <button className="relative z-10 px-8 flex items-center justify-center gap-3 py-4 bg-primary text-primary-foreground font-bold rounded-full hover:bg-primary/90 transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-primary/40 text-lg mx-auto w-full sm:w-auto">
                Enroll in the Course Now <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Background glow for CTA */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/20 blur-[150px] rounded-full z-0 pointer-events-none" />
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
