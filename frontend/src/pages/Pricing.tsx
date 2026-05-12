import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check, Loader2 } from "lucide-react";
import ThirdwebPaymentModal from "@/components/ThirdwebPaymentModal";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "@/services/api";
import { toast } from "sonner";

const Pricing = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [cryptoOpen, setCryptoOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [enrollingId, setEnrollingId] = useState<string | null>(null);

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

  const handleEnrollment = async (courseId: string) => {
    if (!isAuthenticated) {
      toast.info("Please register or sign in first");
      navigate("/register", { state: { from: { pathname: "/pricing" } } });
      return;
    }

    setEnrollingId(courseId);
    try {
      await api.post("/enrollments", { courseId });
      toast.success("Successfully enrolled! Course is pending activation.");
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to enroll");
    } finally {
      setEnrollingId(null);
    }
  };

  const handleBuyWithCrypto = (course: any) => {
    if (!isAuthenticated) {
      toast.info("Please register or sign in first to buy with crypto");
      navigate("/register", { state: { from: { pathname: "/pricing" } } });
      return;
    }

    setSelectedCourse({
      id: course._id,
      title: course.title,
      price: course.price
    });
    setCryptoOpen(true);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <section className="bg-hero mx-4 md:mx-6 mt-4 rounded-3xl overflow-hidden relative shadow-2xl animate-in fade-in duration-700 slide-in-from-bottom-4">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <img src="https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=2000&q=80" alt="Crypto Trading" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-hero via-hero/80 to-transparent" />
        </div>
        <div className="container mx-auto px-6 md:px-12 py-12 md:py-20 text-center relative z-10">
          <h1 className="text-hero-foreground text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-2 duration-700 delay-150">Enrollment Plans</h1>
          <p className="text-hero-foreground/80 text-sm md:text-lg max-w-2xl mx-auto font-medium animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            Choose the access tier that fits your trading goals. Master the markets with lifetime access.
          </p>
        </div>
      </section>

      <main className="flex-1 py-16 px-6">
        <div className="container mx-auto">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : courses.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              No courses available for enrollment yet. Please check back later.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {courses.map((course: any, i) => {
                const isHighlighted = i === 1 || course.price > 200; // Just visual logic

                return (
                  <div
                    key={course._id}
                    className={`rounded-3xl border p-8 flex flex-col animate-in fade-in slide-in-from-bottom-8 ${isHighlighted
                      ? "bg-hero border-primary text-hero-foreground transform md:scale-105 shadow-2xl shadow-primary/20 z-10"
                      : "bg-card border-border hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                      }`}
                    style={{ animationDelay: `${i * 150}ms`, animationDuration: '800ms' }}
                  >
                    <h3 className={`font-sans font-semibold text-lg mb-1 ${isHighlighted ? "text-hero-foreground" : "text-foreground"}`}>{course.title}</h3>
                    <p className={`text-xs mb-4 min-h-[40px] ${isHighlighted ? "text-hero-foreground/70" : "text-muted-foreground"}`}>{course.description}</p>
                    <div className="mb-6">
                      <span className={`text-3xl font-bold ${isHighlighted ? "text-hero-foreground" : "text-foreground"}`}>₹{course.price}</span>
                      <span className={`text-sm ${isHighlighted ? "text-hero-foreground/70" : "text-muted-foreground"}`}>/lifetime</span>
                    </div>
                    <ul className="space-y-3 mb-6 flex-1">
                      <li className="flex items-start gap-2 text-sm">
                        <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isHighlighted ? "text-badge-green" : "text-primary"}`} />
                        <span className={isHighlighted ? "text-hero-foreground/90" : "text-foreground"}>Lifetime Access to Course Materials</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isHighlighted ? "text-badge-green" : "text-primary"}`} />
                        <span className={isHighlighted ? "text-hero-foreground/90" : "text-foreground"}>Community Trading Forum Access</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isHighlighted ? "text-badge-green" : "text-primary"}`} />
                        <span className={isHighlighted ? "text-hero-foreground/90" : "text-foreground"}>Regular Content Updates</span>
                      </li>
                    </ul>
                    <div className="space-y-3 mt-auto pt-4">
                      <button
                        onClick={() => handleEnrollment(course._id)}
                        disabled={enrollingId === course._id}
                        className={`w-full py-3 rounded-xl flex justify-center items-center text-sm font-bold transition-opacity hover:opacity-90 disabled:opacity-70 ${isHighlighted
                          ? "bg-primary-foreground text-primary"
                          : "bg-primary text-primary-foreground"
                          }`}
                      >
                        {enrollingId === course._id ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                        {enrollingId === course._id ? "Enrolling..." : "Get Started Now"}
                      </button>
                      <button
                        onClick={() => handleBuyWithCrypto(course)}
                        className={`w-full py-3 rounded-xl text-sm font-bold border transition-colors ${isHighlighted
                          ? "border-hero-foreground/30 text-hero-foreground hover:bg-hero-foreground/10"
                          : "border-border text-foreground hover:bg-muted"
                          }`}
                      >
                        Pay with USDT
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </main>

      {selectedCourse && (
        <ThirdwebPaymentModal
          open={cryptoOpen}
          onOpenChange={setCryptoOpen}
          course={selectedCourse}
          onSuccess={() => {
            navigate("/dashboard");
          }}
        />
      )}
      <Footer />
    </div>
  );
};

export default Pricing;
