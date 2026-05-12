import { Star, Heart, ChevronLeft, ChevronRight } from "lucide-react";
const mentorThumb1 = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"; // Professional Man
const mentorThumb2 = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"; // Professional Woman
const mentorThumb3 = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80"; // Professional Man 2
const mentorThumb4 = "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80"; // Professional Woman 2

const mentors = [
  { img: mentorThumb1, name: "Alexander Smith", role: "Crypto Analyst", desc: "Expert in digital asset management and blockchain ecosystem strategies.", rating: 4.9, reviews: "22k" },
  { img: mentorThumb2, name: "Sarah Webb", role: "DeFi Expert", desc: "Expert in digital asset management and blockchain ecosystem strategies.", rating: 4.8, reviews: "18k" },
  { img: mentorThumb3, name: "David Chen", role: "Blockchain Dev", desc: "Expert in digital asset management and blockchain ecosystem strategies.", rating: 5.0, reviews: "14k" },
  { img: mentorThumb4, name: "Elena Rodriguez", role: "Trading Mentor", desc: "Expert in digital asset management and blockchain ecosystem strategies.", rating: 4.7, reviews: "12k" },
];

const MentorsSection = () => {
  return (
    <section className="py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-start justify-between mb-16">
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-xs mb-3 block">Expert Guidance</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground">
              Learn from experienced<br />
              <span className="relative">
                crypto mentors
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 8C40 2 160 2 198 8" stroke="hsl(var(--primary))" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
          </div>
          <div className="hidden md:block w-20 h-10 bg-primary/20 backdrop-blur-sm rounded-t-full relative">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-5 bg-primary rounded-t-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mentors.map((mentor, i) => (
            <div key={i} className="bg-card rounded-3xl border border-border p-6 shadow-xl shadow-black/5 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group animate-in fade-in slide-in-from-bottom-8" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="flex items-center gap-4 mb-5">
                <img src={mentor.img} alt={mentor.name} className="w-16 h-16 rounded-full object-cover ring-4 ring-primary/10 group-hover:ring-primary/30 transition-all" />
                <div>
                  <p className="font-bold text-foreground text-base">{mentor.name}</p>
                  <p className="text-xs text-primary font-medium uppercase tracking-wider">{mentor.role}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{mentor.desc}</p>
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <div className="flex items-center gap-2 text-sm">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold text-foreground">{mentor.rating}</span>
                </div>
                <div className="text-xs text-muted-foreground font-medium bg-secondary/50 px-3 py-1 rounded-full">
                  {mentor.reviews} students
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MentorsSection;
