import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle2, ShieldCheck, TrendingUp, BookOpen, Lightbulb, Users, Target, Shield, BookMarked, Globe } from "lucide-react";

// Content Data Structures

const corePillars = [
  {
    title: "Strong Foundations",
    desc: "We build strong foundations before advancing to professional-level strategies. Understanding blockchain fundamentals is as important as mastering trading techniques.",
    icon: <BookMarked className="w-6 h-6 text-primary" />
  },
  {
    title: "Practical Education",
    desc: "We focus on delivering practical, market-oriented education rather than theoretical overload, training individuals to analyze markets independently.",
    icon: <Target className="w-6 h-6 text-primary" />
  },
  {
    title: "Risk Management",
    desc: "We emphasize risk management as the backbone of long-term sustainability, teaching discipline, patience, and structured capital allocation.",
    icon: <Shield className="w-6 h-6 text-primary" />
  },
  {
    title: "Security & Scam Prevention",
    desc: "Protecting digital assets is as important as growing them. Our programs highlight wallet safety, exchange security, and fraud detection techniques.",
    icon: <ShieldCheck className="w-6 h-6 text-primary" />
  },
  {
    title: "Web3 Readiness",
    desc: "From decentralized finance to NFTs and smart contracts, we ensure our students stay future-ready for the evolving Web3 ecosystem.",
    icon: <Globe className="w-6 h-6 text-primary" />
  },
  {
    title: "Balanced Learning",
    desc: "We combine technical analysis, fundamental evaluation, and strategic execution to nurture professionals who act with knowledge rather than hype.",
    icon: <TrendingUp className="w-6 h-6 text-primary" />
  }
];

const About = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-hero mx-4 md:mx-6 mt-4 rounded-3xl overflow-hidden relative animate-in fade-in duration-1000 slide-in-from-bottom-4">
        <div className="absolute inset-0 z-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1642239817349-3e1cf98817a5?auto=format&fit=crop&w=2000&q=80" alt="Crypto Technology" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-hero via-hero/80 to-transparent" />
        </div>

        <div className="container mx-auto px-6 md:px-12 py-20 md:py-32 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary-foreground text-sm font-semibold tracking-wide uppercase mb-8 border border-primary/30 animate-in fade-in slide-in-from-bottom-2 duration-700 delay-150">
            <Lightbulb className="w-4 h-4" /> About BBESPL
          </div>
          <h1 className="text-hero-foreground text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            Empowering the Next Generation of Digital Finance
          </h1>
          <p className="text-hero-foreground/80 text-lg md:text-xl mb-10 max-w-3xl mx-auto font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-2 duration-700 delay-300">
            At BBESPL, our mission is to create a generation of financially aware, strategically disciplined, and technologically empowered individuals in the field of cryptocurrency and blockchain.
          </p>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary/40 blur-[100px] rounded-full z-0" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-secondary/40 blur-[100px] rounded-full z-0" />
      </section>

      {/* Core Philosophy Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-[-10%] w-[30%] h-[50%] bg-primary/5 blur-[100px] -z-10 rounded-full" />

        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-balance">
            Education, Clarity, and Responsible Participation
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed text-left md:text-center">
            <p>
              We believe that true success in digital finance begins with education. Our primary mission is to simplify the complex world of cryptocurrency and make it accessible to learners from all backgrounds.
            </p>
            <p>
              We aim to eliminate misinformation and confusion that often surrounds digital assets. We strive to replace speculation with structured knowledge and informed decision-making. Our mission is to ensure that every learner understands not only <span className="font-semibold text-foreground">how crypto markets work — but why they work.</span>
            </p>
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-border max-w-6xl mx-auto" />

      {/* Pillars of Education (Grid) */}
      <section className="py-24 px-6 bg-section-bg/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-4 block">Our Approach</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Pillars of Our Education</h2>
            <p className="text-muted-foreground text-lg">How we build confident and knowledgeable traders.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {corePillars.map((pillar, i) => (
              <div key={i} className="bg-card p-8 rounded-3xl border border-border hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group shadow-sm">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  {React.cloneElement(pillar.icon, { className: "w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" })}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{pillar.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-border max-w-6xl mx-auto" />

      {/* The BBESPL Philosophy (Split Layout) */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-[-10%] w-[30%] h-[50%] bg-primary/5 blur-[100px] -z-10 rounded-full -translate-y-1/2" />

        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                  Developing Complete Crypto Professionals
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  BBESPL is committed to ethical education and responsible financial participation. We discourage unrealistic expectations and promote practical growth models, aiming to build long-term value instead of promoting short-term shortcuts.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our mission extends beyond trading. We educate learners about tokenomics, market capitalization, and blockchain ecosystems. We prepare them to understand token launches, listing mechanisms, and community growth strategies.
                </p>
              </div>

              <ul className="space-y-4">
                {[
                  "Fostering analytical thinking and independent research.",
                  "Encouraging learners to question and validate information.",
                  "Guiding learners to avoid emotional trading.",
                  "Inspiring confidence through structured progression."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 bg-muted/30 p-4 rounded-xl border border-border/50">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:w-1/2 w-full relative">
              <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative group">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
                  alt="Team collaborating and learning"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-background/90 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                    <div className="flex items-center gap-4 mb-2">
                      <Users className="w-8 h-8 text-primary" />
                      <h4 className="text-xl font-bold text-foreground">Supportive Learning</h4>
                    </div>
                    <p className="text-muted-foreground">BBESPL seeks to create a supportive learning environment where growth is continuous. Our 90-day transformation model is built to ensure clarity at every stage.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Statement Block */}
      <section className="py-24 px-6 bg-hero mx-4 md:mx-6 mb-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 z-0 opacity-15">
          <img src="https://images.unsplash.com/photo-1639762681057-408e52192e55?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Blockchain Tech Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-hero via-hero/70 to-hero/90" />
        </div>

        <div className="container mx-auto max-w-4xl relative z-10">
          <Globe className="w-16 h-16 text-primary mx-auto mb-8 opacity-90 drop-shadow-lg" />
          <h2 className="text-3xl md:text-5xl font-bold text-hero-foreground mb-8 leading-tight text-balance">
            We envision a future where individuals participate in crypto markets responsibly and intelligently.
          </h2>

          <div className="space-y-6 text-xl text-hero-foreground/90 leading-relaxed mb-16 italic font-medium max-w-3xl mx-auto">
            <p>
              We aim to reduce financial losses caused by lack of knowledge and poor risk management. Our mission is to empower people with tools that build sustainable wealth strategies.
            </p>
            <p>
              We believe education is the most powerful investment in the digital age. Through systematic training, we aim to unlock new opportunities in decentralized finance. We are committed to excellence, integrity, and innovation in crypto education.
            </p>
          </div>

          <div className="p-8 bg-background/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl max-w-2xl mx-auto group hover:scale-[1.02] transition-transform duration-500 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors" />
            <h3 className="text-2xl md:text-3xl font-bold text-hero-foreground mb-4 relative z-10">
              At BBESPL, our mission is not just to teach cryptocurrency —
            </h3>
            <p className="text-hero-foreground/90 text-xl font-medium relative z-10">
              It is to build confidence, cultivate discipline, and shape informed participants of the global digital economy.
            </p>
          </div>
        </div>

        {/* Background glow for CTA */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/20 blur-[150px] rounded-full z-0 pointer-events-none" />
      </section>

      <Footer />
    </div>
  );
};

export default About;
