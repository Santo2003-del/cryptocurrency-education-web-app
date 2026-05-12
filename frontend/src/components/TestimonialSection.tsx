const testimonialThumb = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80";
const mentorThumb1 = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80";
const mentorThumb2 = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80";

const TestimonialSection = () => {
  return (
    <section className="py-24 px-6 bg-section-bg/50 border-y border-border/50 animate-in fade-in duration-700">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="text-primary text-6xl leading-none mb-6 font-serif opacity-50">"</div>
        <h2 className="text-3xl md:text-5xl font-extrabold text-foreground mb-10 animate-in fade-in slide-in-from-bottom-2 duration-700">Student Success</h2>
        <blockquote className="text-foreground/80 md:text-2xl leading-relaxed mb-12 font-medium italic animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
          "Since enrolling in the 90-Day Master Program, my understanding of the crypto market has completely transformed. The transition from basics to advanced futures trading was seamless, allowing me to finally trade with confidence and a proven risk-management strategy."
        </blockquote>

        <div className="flex flex-col items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <div className="flex items-center justify-center -space-x-4">
            <img src={testimonialThumb} alt="Theresa" className="w-14 h-14 rounded-full object-cover ring-4 ring-background shadow-lg" />
            <img src={mentorThumb1} alt="Reviewer" className="w-14 h-14 rounded-full object-cover ring-4 ring-background shadow-lg" />
            <img src={mentorThumb2} alt="Reviewer" className="w-14 h-14 rounded-full object-cover ring-4 ring-background shadow-lg relative z-10" />
            <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center ring-4 ring-background shadow-lg text-primary-foreground text-sm font-bold relative z-20">
              +1k
            </div>
          </div>
          <div>
            <p className="font-bold text-foreground text-lg mb-1">
              Theresa Webb
            </p>
            <p className="text-sm font-medium text-primary uppercase tracking-widest">
              Program Alumni
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
