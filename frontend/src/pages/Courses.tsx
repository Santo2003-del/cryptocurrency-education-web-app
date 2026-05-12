import React from "react";
import { CheckCircle2, Award, Clock, BookOpen, ChevronRight, ShieldCheck, Target, Zap, LayoutDashboard, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

// Data structures for sections
const whyChooseUs = [
  { title: "Structured 3-Level Program", desc: "A linear learning path designed for maximum retention.", icon: <LayoutDashboard className="w-6 h-6 text-primary" /> },
  { title: "Beginner to Advanced", desc: "No prior knowledge required. Grow into an expert.", icon: <TrendingUp className="w-6 h-6 text-primary" /> },
  { title: "Practical Trading", desc: "Real-world scenarios and actionable trading knowledge.", icon: <Zap className="w-6 h-6 text-primary" /> },
  { title: "Risk Management", desc: "Learn how to protect your capital in volatile markets.", icon: <ShieldCheck className="w-6 h-6 text-primary" /> },
  { title: "Security & Scam Awareness", desc: "Identify and avoid common pitfalls and scams.", icon: <Target className="w-6 h-6 text-primary" /> },
  { title: "Industry Relevant", desc: "Up-to-date topics reflecting the current crypto landscape.", icon: <BookOpen className="w-6 h-6 text-primary" /> },
];

const courseLevels = [
  {
    level: "Level 1 – Beginner",
    color: "border-blue-200 bg-blue-50/50 dark:border-blue-900/50 dark:bg-blue-950/20",
    topics: [
      "Introduction to Cryptocurrency",
      "How Blockchain Works",
      "Bitcoin history",
      "Centralized vs Decentralized systems",
      "Public and Private Keys",
      "Wallets (Hot & Cold)",
      "Major Coins (Bitcoin, Ethereum, Stablecoins)",
      "Exchange Setup & KYC",
      "Spot Trading Basics",
      "Security awareness",
    ]
  },
  {
    level: "Level 2 – Intermediate",
    color: "border-purple-200 bg-purple-50/50 dark:border-purple-900/50 dark:bg-purple-950/20",
    topics: [
      "Technical Analysis",
      "Candlestick Patterns",
      "Support and Resistance",
      "RSI and MACD Indicators",
      "Fundamental Analysis",
      "Market Cap and Tokenomics",
      "Risk Management",
      "Stop Loss Strategies",
      "Capital Allocation",
      "Avoiding crypto scams",
    ]
  },
  {
    level: "Level 3 – Advanced",
    color: "border-orange-200 bg-orange-50/50 dark:border-orange-900/50 dark:bg-orange-950/20",
    topics: [
      "Futures and Margin Trading",
      "Long and Short positions",
      "Leverage and Liquidation",
      "Hedging strategies",
      "DeFi fundamentals",
      "Staking and Yield Farming",
      "NFT basics",
      "Smart Contracts",
      "DEX vs CEX",
      "Airdrops and passive income strategies",
      "Token launches and listings",
    ]
  }
];

const Courses = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-hero mx-4 md:mx-6 mt-4 rounded-3xl overflow-hidden relative animate-in fade-in duration-1000 slide-in-from-bottom-4">
        <div className="absolute inset-0 z-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1621416894569-0f39ed31d247?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Crypto Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-hero via-hero/80 to-transparent" />
        </div>
        <div className="container mx-auto px-6 md:px-12 py-16 md:py-24 text-center relative z-10">
          <p className="text-hero-foreground/80 md:text-sm text-xs tracking-[0.2em] uppercase font-semibold mb-6 animate-in fade-in slide-in-from-bottom-2 duration-700 delay-150">
            90-Day Complete Crypto Education Master Program
          </p>
          <h1 className="text-hero-foreground text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            Master Cryptocurrency & Blockchain with Industry-Level Expertise
          </h1>
          <p className="text-hero-foreground/80 text-base md:text-lg mb-10 max-w-2xl mx-auto font-medium animate-in fade-in slide-in-from-bottom-2 duration-700 delay-300">
            Designed to transform beginners into confident crypto professionals.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            <Link to="/pricing" className="inline-flex justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/40 w-full sm:w-auto text-base">
              Enroll Now
            </Link>
            <button className="px-8 py-4 bg-background/10 backdrop-blur-md text-hero-foreground font-semibold rounded-full hover:bg-background/20 transition-all hover:scale-105 w-full sm:w-auto text-base border border-hero-foreground/20">
              Download Course Brochure
            </button>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-24 h-24 bg-primary/40 blur-[80px] rounded-full z-0" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-secondary/40 blur-[80px] rounded-full z-0" />
      </section>

      {/* Introduction Section */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-[-10%] w-[30%] h-[50%] bg-primary/5 blur-[100px] -z-10 rounded-full" />
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">The Future of Digital Finance is Here</h2>
          <p className="text-base text-muted-foreground leading-relaxed mb-12">
            Cryptocurrency and blockchain technology are undeniably the future of digital finance.
            This comprehensive course is meticulously designed to provide you with step-by-step knowledge
            of crypto markets, practical trading strategies, underlying blockchain mechanics, and the
            expanding world of decentralized finance (DeFi).
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
            {[
              "Strong foundation in crypto & blockchain",
              "Practical, hands-on trading knowledge",
              "Advanced risk management strategies",
              "Understanding DeFi, NFTs & Smart Contracts",
              "Professional certification upon completion"
            ].map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-muted/50 p-4 rounded-2xl border border-border/50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-foreground">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-border max-w-6xl mx-auto" />

      {/* Why Choose Us Section */}
      <section className="py-20 px-6 bg-section-bg/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose This Program?</h2>
            <p className="text-base text-muted-foreground">Everything you need to succeed in the digital economy.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, i) => (
              <div key={i} className="bg-card p-6 rounded-3xl border border-border hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  {React.cloneElement(item.icon, { className: "w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" })}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-border max-w-6xl mx-auto" />

      {/* Course Structure Section */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute top-10 left-[-10%] w-[30%] h-[50%] bg-primary/5 blur-[100px] -z-10 rounded-full" />
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Program Curriculum</h2>
            <p className="text-base text-muted-foreground">A structured journey from basics to advanced mastery.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {courseLevels.map((level, i) => (
              <div key={i} className={`rounded-3xl border ${level.color} p-8 flex flex-col h-full shadow-lg shadow-black/5 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300`}>
                <div className="mb-6 pb-4 border-b border-foreground/10">
                  <h3 className="text-xl font-bold text-foreground">{level.level}</h3>
                </div>
                <ul className="space-y-4 flex-1">
                  {level.topics.map((topic, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      <span className="text-foreground/80 font-medium leading-tight text-sm">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-border max-w-6xl mx-auto" />

      {/* Course Duration & Certification */}
      <section className="py-20 px-6 bg-section-bg/50">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card p-10 rounded-3xl border border-border flex flex-col items-center text-center shadow-lg shadow-black/5 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">90 Days Complete Program</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Designed to provide step-by-step structured learning and practical implementation over a focused 3-month period.
              </p>
            </div>

            <div className="bg-card p-10 rounded-3xl border border-border flex flex-col items-center text-center shadow-lg shadow-black/5 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Professional Certification</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Students will receive a recognized professional certification after successfully completing the full curriculum.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Call To Action */}
      <section className="py-20 px-6 bg-hero mx-4 md:mx-6 mb-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 z-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1639762681057-408e52192e55?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Blockchain Tech Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-hero via-hero/60 to-transparent" />
        </div>
        <div className="container mx-auto max-w-3xl relative z-10">
          <BookOpen className="w-12 h-12 text-primary mx-auto mb-6 opacity-90 drop-shadow-lg" />
          <h2 className="text-3xl font-bold text-hero-foreground mb-4">Our Vision</h2>
          <p className="text-lg md:text-xl text-hero-foreground/90 leading-relaxed mb-12 italic font-medium">
            "To educate people about cryptocurrency and help them participate responsibly, safely, and profitably in the digital economy."
          </p>

          <div className="p-8 bg-background/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl hover:scale-[1.02] transition-transform duration-500 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors" />
            <h3 className="text-2xl font-bold text-hero-foreground mb-3 relative z-10">Ready to Start Your Journey?</h3>
            <p className="text-hero-foreground/80 mb-6 text-base relative z-10">Join the Master Program today and secure your financial future.</p>
            <Link to="/pricing" className="w-fit relative z-10 px-8 py-4 bg-primary text-primary-foreground font-bold rounded-full hover:bg-primary/90 transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-primary/40 text-base flex items-center gap-2 mx-auto">
              Enroll in the Course Now <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Background glow for CTA */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/30 blur-[150px] rounded-full z-0 pointer-events-none" />
      </section>

      <Footer />
    </div>
  );
};

export default Courses;
