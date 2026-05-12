import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import {
  TrendingUp, BarChart3, Activity, DollarSign,
  CheckCircle2, ArrowRight, Zap, Globe, Shield,
  Cpu, BrainCircuit, Rocket, Clock, Target,
  BookOpen, LineChart, Users, Bot
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const ForexTrading = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Forex Trading Education | CryptoEdu";
  }, []);

  return (
    <div className="min-h-screen bg-background selection:bg-primary/30">
      <Navbar />

      {/* SECTION 1 — HERO */}
      <section className="bg-hero mx-4 md:mx-6 mt-4 rounded-[2.5rem] overflow-hidden relative border border-gray-200/10">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-emerald-400/15 blur-[120px] rounded-full" />
        </div>
        <div className="container mx-auto px-6 md:px-12 py-16 md:py-28 relative z-10 text-center lg:text-left">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="flex-1 max-w-3xl">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <Badge className="mb-6 bg-white/10 text-white border-white/20 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em]">
                  Forex Trading
                </Badge>
                <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-5 tracking-tight">
                  Master Professional <br />
                  <span className="text-emerald-400">Forex Trading</span>
                </h1>
                <p className="text-white/80 text-sm md:text-base mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">
                  Learn smart forex trading strategies, technical analysis, and automated market systems with CryptoEdu.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <Button size="lg" className="rounded-full px-10 h-14 text-sm font-bold bg-primary text-primary-foreground hover:opacity-90 transition-opacity group">
                    Start Learning
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full px-10 h-14 text-sm font-bold border-white/20 bg-white/5 text-white hover:bg-white/10 backdrop-blur-md">
                    Explore Strategies
                  </Button>
                </div>
                <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-8 border-t border-white/10 pt-8 max-w-2xl mx-auto lg:mx-0">
                  {[
                    { val: "$6.6T", label: "Daily Volume" },
                    { val: "24/5", label: "Market Hours" },
                    { val: "180+", label: "Currency Pairs" },
                    { val: "98%", label: "Accuracy" }
                  ].map((s, i) => (
                    <div key={i} className="text-left">
                      <span className="block text-2xl font-extrabold text-white">{s.val}</span>
                      <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold">{s.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div className="hidden lg:block flex-1 max-w-[380px]" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 relative">
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/20 blur-3xl rounded-full" />
                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center"><LineChart className="w-5 h-5 text-white" /></div>
                      <span className="font-bold text-white text-sm">EUR/USD</span>
                    </div>
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-none text-[10px]">Live</Badge>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div className="h-full bg-emerald-400" animate={{ width: ["20%", "75%", "45%", "90%"] }} transition={{ duration: 8, repeat: Infinity }} />
                    </div>
                    <div className="h-2 w-3/4 bg-white/5 rounded-full overflow-hidden">
                      <motion.div className="h-full bg-primary" animate={{ width: ["10%", "60%", "30%", "80%"] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} />
                    </div>
                  </div>
                  <div className="pt-4 flex justify-between items-end">
                    <div>
                      <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Bid Price</span>
                      <div className="text-2xl font-extrabold text-emerald-400">1.0847</div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Spread</span>
                      <div className="text-lg font-extrabold text-white">0.8 pip</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — WHAT IS FOREX TRADING */}
      <section className="py-20 md:py-28">
        <div className="container px-6 mx-auto">
          <motion.div {...fadeIn} className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-4">What is <span className="text-primary">Forex Trading?</span></h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">The foreign exchange market is the world's largest and most liquid financial market, with over $6.6 trillion traded daily.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <Globe className="w-6 h-6" />, title: "Global Market", desc: "Trade currencies from every major economy — accessible 24 hours a day, five days a week across global time zones." },
              { icon: <DollarSign className="w-6 h-6" />, title: "Deep Liquidity", desc: "Massive daily trading volume means tight spreads and reliable order execution at any position size." },
              { icon: <Clock className="w-6 h-6" />, title: "Trading Sessions", desc: "London, New York, Tokyo, Sydney — leverage overlapping sessions for peak volatility and opportunity." },
              { icon: <BarChart3 className="w-6 h-6" />, title: "Technical Analysis", desc: "Use chart patterns, indicators, and price action to identify high-probability trade setups." },
              { icon: <Shield className="w-6 h-6" />, title: "Risk Management", desc: "Protect your capital with stop-loss orders, position sizing, and disciplined risk-to-reward ratios." },
              { icon: <TrendingUp className="w-6 h-6" />, title: "Market Timing", desc: "Learn to enter and exit positions at optimal moments using multi-timeframe analysis." }
            ].map((item, idx) => (
              <motion.div key={idx} {...fadeIn} transition={{ delay: idx * 0.08 }} className="group p-7 rounded-2xl bg-muted/30 border border-gray-200 hover:border-primary/30 hover:bg-primary/[0.03] transition-all duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">{item.icon}</div>
                <h3 className="text-base font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — FOREX STRATEGIES */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container px-6 mx-auto">
          <motion.div {...fadeIn} className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-4">Proven Forex <span className="text-primary">Strategies</span></h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">Master the trading styles used by professional forex traders worldwide.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Scalping", desc: "High-frequency entries targeting 5-15 pip moves on 1-5 minute charts.", color: "from-emerald-500/10 to-emerald-500/5", icon: <Zap className="w-6 h-6" /> },
              { title: "Day Trading", desc: "Intraday positions opened and closed within a single session.", color: "from-primary/10 to-primary/5", icon: <Activity className="w-6 h-6" /> },
              { title: "Swing Trading", desc: "Hold trades for days to weeks, capturing medium-term trends.", color: "from-blue-500/10 to-blue-500/5", icon: <TrendingUp className="w-6 h-6" /> },
              { title: "Trend Trading", desc: "Ride powerful trends using moving averages and momentum indicators.", color: "from-amber-500/10 to-amber-500/5", icon: <LineChart className="w-6 h-6" /> }
            ].map((s, i) => (
              <motion.div key={i} {...fadeIn} transition={{ delay: i * 0.1 }} className={`group p-7 rounded-2xl bg-gradient-to-b ${s.color} border border-gray-200 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300`}>
                <div className="w-12 h-12 bg-background rounded-xl flex items-center justify-center text-primary mb-5 border border-gray-100 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors duration-300">{s.icon}</div>
                <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — AI FOREX BOTS */}
      <section className="py-20 md:py-28">
        <div className="container px-6 mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div className="lg:w-1/2" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-[10px] font-bold uppercase tracking-wider">AI-Powered</Badge>
              <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mb-4 leading-tight">CryptoEdu <span className="text-primary">AI Forex Bots</span></h2>
              <p className="text-muted-foreground text-sm mb-8 leading-relaxed">Our proprietary algorithms execute trades with precision — zero emotions, zero hesitation. Designed to complement the strategies taught in our premium courses.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { icon: <Target className="w-4 h-4" />, text: "Live Market Scanning" },
                  { icon: <Zap className="w-4 h-4" />, text: "Automated Signals" },
                  { icon: <Shield className="w-4 h-4" />, text: "Smart Stop-Loss" },
                  { icon: <Rocket className="w-4 h-4" />, text: "Fast Execution" },
                  { icon: <BrainCircuit className="w-4 h-4" />, text: "AI Market Analysis" },
                  { icon: <Cpu className="w-4 h-4" />, text: "Risk Control System" }
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">{f.icon}</div>
                    <span className="text-sm font-semibold text-foreground/80">{f.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div className="lg:w-1/2 w-full" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-background border border-gray-200 rounded-[2rem] p-8 md:p-10">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-primary rounded-2xl flex items-center justify-center text-white"><Bot className="w-6 h-6" /></div>
                    <span className="font-bold text-lg text-foreground tracking-tight">Bot Analytics</span>
                  </div>
                  <Badge variant="outline" className="border-border text-muted-foreground">Live Feed</Badge>
                </div>
                <div className="space-y-6">
                  <div className="flex justify-between items-end border-b border-border pb-5">
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Success Rate</span>
                      <div className="text-3xl font-extrabold text-primary">94.2%</div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Active Trades</span>
                      <div className="text-xl font-extrabold text-foreground">1,280</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Daily ROI</span>
                      <div className="text-xl font-extrabold text-emerald-500">+12.4%</div>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Monthly Avg</span>
                      <div className="text-xl font-extrabold text-foreground">+245%</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — FOREX LEARNING SYSTEM */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container px-6 mx-auto">
          <motion.div {...fadeIn} className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-4">Your Forex <span className="text-primary">Learning System</span></h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">A structured path from beginner to professional forex trader.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: <BookOpen className="w-6 h-6" />, title: "Beginner Guides", desc: "Foundational concepts — pips, lots, leverage, and your first trade." },
              { icon: <BarChart3 className="w-6 h-6" />, title: "Technical Indicators", desc: "RSI, MACD, Bollinger Bands, and Fibonacci retracements explained." },
              { icon: <BrainCircuit className="w-6 h-6" />, title: "Trading Psychology", desc: "Master discipline, manage emotions, and develop a winning mindset." },
              { icon: <LineChart className="w-6 h-6" />, title: "Market Analysis", desc: "Fundamental and technical analysis tutorials with real examples." },
              { icon: <Users className="w-6 h-6" />, title: "Live Mentorship", desc: "Weekly sessions with professional traders for direct guidance." }
            ].map((item, i) => (
              <motion.div key={i} {...fadeIn} transition={{ delay: i * 0.08 }} className="p-7 rounded-2xl bg-background border border-gray-200 hover:border-primary/30 transition-all duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-5">{item.icon}</div>
                <h3 className="text-base font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — FOREX CTA */}
      <section className="py-20 md:py-28 px-6">
        <div className="container mx-auto">
          <div className="bg-hero rounded-[2.5rem] p-10 md:p-20 text-center relative overflow-hidden border border-gray-200/10">
            <div className="absolute inset-0 bg-primary/10 blur-[100px] pointer-events-none" />
            <div className="relative z-10">
              <motion.div {...fadeIn}>
                <h2 className="text-white text-2xl md:text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
                  Build Your Forex <br /><span className="text-emerald-400">Trading Skills</span>
                </h2>
                <p className="text-white/70 text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed font-medium">
                  Start your journey with CryptoEdu's professional forex education and AI-powered trading tools.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="rounded-full h-14 px-10 text-sm font-bold bg-primary text-primary-foreground hover:opacity-90 group">
                    Join Now <Rocket className="ml-2 w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full h-14 px-10 text-sm font-bold border-white/20 bg-white/5 text-white hover:bg-white/10">
                    Start Learning
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ForexTrading;
