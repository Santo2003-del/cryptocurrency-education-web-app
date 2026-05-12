import { useState, useEffect } from "react";
import { Clock, CheckCircle2, BookOpen } from "lucide-react";
import api, { STORAGE_URL } from "@/services/api";
import { Link, useNavigate } from "react-router-dom";
import ThirdwebPaymentModal from "./ThirdwebPaymentModal";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

// Hardcoded fallback data
const fallbackThumb1 = "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=800&q=80";
const fallbackThumb2 = "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80";
const fallbackThumb3 = "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80";
const fallbackThumbs = [fallbackThumb1, fallbackThumb2, fallbackThumb3];

const colors = [
  "border-blue-200/50 bg-blue-50/30",
  "border-purple-200/50 bg-purple-50/30",
  "border-orange-200/50 bg-orange-50/30"
];

const fallbackLevels = [
  {
    level: "Level 1 – Beginner",
    topics: ["Introduction to Cryptocurrency", "How Blockchain Works", "Bitcoin history", "Wallets (Hot & Cold)", "Spot Trading Basics"]
  },
  {
    level: "Level 2 – Intermediate",
    topics: ["Technical Analysis", "Candlestick Patterns", "Support and Resistance", "Risk Management", "Stop Loss Strategies"]
  },
  {
    level: "Level 3 – Advanced",
    topics: ["Futures and Margin Trading", "Leverage and Liquidation", "Hedging strategies", "DeFi fundamentals", "Smart Contracts"]
  }
];

const CoursesSection = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await api.get("/courses");
        setCourses(response.data);
      } catch (error) {
        console.error("Failed to load courses");
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <section className="py-24 px-6 relative overflow-hidden bg-background">
      <div className="absolute top-[-10%] right-[-5%] w-[30%] h-[40%] bg-primary/5 blur-[100px] -z-10 rounded-full" />

      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="text-primary font-bold tracking-widest uppercase text-xs mb-3 block">From Basics To Mastery</span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4 tracking-tight">
            Program <span className="text-primary">Curriculum</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A structured journey designed to map exactly to your crypto education needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="bg-card rounded-[2.5rem] border border-border h-[450px] animate-pulse shadow-xl" />
            ))
          ) : courses.length > 0 ? (
            courses.map((course, i) => {
              const colorClass = colors[i % colors.length];
              return (
                <div key={course._id} className={`group bg-card rounded-[2.5rem] border ${colorClass} overflow-hidden hover:shadow-2xl hover:translate-y-[-8px] transition-all duration-500 flex flex-col h-full border-white/5 shadow-xl`}>
                  <div className="relative overflow-hidden h-60">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500 z-10" />
                    {course.thumbnail ? (
                      <img 
                        src={course.thumbnail.startsWith('http') ? course.thumbnail : `${STORAGE_URL}${course.thumbnail}`} 
                        alt={course.title} 
                        onError={(e) => { e.currentTarget.src = fallbackThumbs[i % fallbackThumbs.length]; e.currentTarget.onerror = null; }}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                      />
                    ) : (
                      <img 
                        src={fallbackThumbs[i % fallbackThumbs.length]} 
                        alt={course.title} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                      />
                    )}

                    {/* Duration Badge */}
                    <div className="absolute top-4 left-4 z-20 bg-background/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg border border-white/10">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      <span className="text-[10px] font-black uppercase tracking-wider">{course.duration || '90 Days'}</span>
                    </div>

                    {/* Price Badge */}
                    <div className="absolute top-4 right-4 z-20 bg-primary px-4 py-1.5 rounded-full shadow-lg shadow-primary/20">
                      <span className="text-xs font-black text-primary-foreground">₹{course.price}</span>
                    </div>

                    {/* Certification Badge */}
                    <div className="absolute bottom-4 left-4 z-20 flex items-center gap-1.5 bg-emerald-500/90 backdrop-blur-sm px-3 py-1 rounded-lg shadow-lg border border-white/10">
                      <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                      <span className="text-[10px] font-bold text-white uppercase tracking-tighter">Certification Provided</span>
                    </div>
                  </div>

                  <div className="p-8 flex flex-col flex-1">
                    <h3 className="text-2xl font-black text-foreground mb-3 leading-tight group-hover:text-primary transition-colors line-clamp-2">{course.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1 italic leading-relaxed">
                      "{course.description}"
                    </p>

                    <button 
                      onClick={() => {
                        if (!isAuthenticated) {
                          toast.info("Please sign in to purchase courses");
                          navigate("/signin");
                          return;
                        }
                        setSelectedCourse({
                          id: course._id,
                          title: course.title,
                          price: course.price
                        });
                        setModalOpen(true);
                      }}
                      className="w-full bg-primary text-primary-foreground text-center py-4 rounded-2xl text-sm font-black hover:opacity-90 transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-primary/20"
                    >
                      Buy Now (USDT)
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full py-12 text-center bg-muted/20 rounded-3xl border border-dashed border-border">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
              <p className="text-muted-foreground font-medium">No courses available at the moment. Check back soon!</p>
            </div>
          )}
        </div>

        <div className="mt-16 text-center animate-in fade-in fill-mode-both delay-300">
          <Link to="/pricing" className="inline-flex items-center gap-2 bg-muted/50 text-foreground px-10 py-4 rounded-full font-black text-sm hover:bg-muted transition-all hover:scale-105 border border-border">
            Learn More About Our Methodology
          </Link>
        </div>
      </div>

      {selectedCourse && (
        <ThirdwebPaymentModal
          open={modalOpen}
          onOpenChange={setModalOpen}
          course={selectedCourse}
          onSuccess={() => {
            // Optionally refresh or redirect
          }}
        />
      )}
    </section>
  );
};

export default CoursesSection;
