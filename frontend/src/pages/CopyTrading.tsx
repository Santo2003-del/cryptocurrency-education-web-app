import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import {
  Users, TrendingUp, Shield, CheckCircle2, ArrowRight,
  Zap, Copy, BarChart3, Target, DollarSign,
  Clock, Rocket, PieChart, Award, BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const CopyTrading = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Professional Copy Trading Platform | CryptoEdu";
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
                  Copy Trading
                </Badge>
                <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-5 tracking-tight">
                  Copy Professional Traders <br />
                  <span className="text-emerald-400">Automatically</span>
                </h1>
                <p className="text-white/80 text-sm md:text-base mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">
                  Follow experienced traders and grow your portfolio with smart copy trading systems.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <Button size="lg" className="rounded-full px-10 h-14 text-sm font-bold bg-primary text-primary-foreground hover:opacity-90 transition-opacity group">
                    Start Copy Trading
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full px-10 h-14 text-sm font-bold border-white/20 bg-white/5 text-white hover:bg-white/10 backdrop-blur-md">
                    Explore Traders
                  </Button>
                </div>
                <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-8 border-t border-white/10 pt-8 max-w-2xl mx-auto lg:mx-0">
                  {[
                    { val: "8,400+", label: "Active Copiers" },
                    { val: "94%", label: "Success Rate" },
                    { val: "+245%", label: "Avg. ROI" },
                    { val: "$12M+", label: "Total Profit" }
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
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-emerald-400/20 blur-3xl rounded-full" />
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-white text-sm">Top Performer</span>
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-none text-[10px]">Verified</Badge>
                  </div>
                  {[
                    { name: "Global Master", roi: "+412%", win: "95%" },
                    { name: "Strategy Pro", roi: "+345%", win: "92%" }
                  ].map((t, i) => (
                    <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-9 h-9 bg-primary/30 rounded-full flex items-center justify-center"><Users className="w-4 h-4 text-emerald-400" /></div>
                        <span className="font-bold text-white text-sm">{t.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <div>
                          <span className="text-[9px] text-white/40 uppercase tracking-widest font-bold">ROI</span>
                          <div className="text-lg font-extrabold text-emerald-400">{t.roi}</div>
                        </div>
                        <div className="text-right">
                          <span className="text-[9px] text-white/40 uppercase tracking-widest font-bold">Win Rate</span>
                          <div className="text-lg font-extrabold text-white">{t.win}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — WHAT IS COPY TRADING */}
      <section className="py-20 md:py-28">
        <div className="container px-6 mx-auto">
          <motion.div {...fadeIn} className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-4">What is <span className="text-primary">Copy Trading?</span></h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">Mirror the strategies of expert traders automatically — no experience required.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Copy className="w-6 h-6" />, title: "Mirror Expert Trades", desc: "Automatically replicate positions opened by verified professional traders in real time." },
              { icon: <Users className="w-6 h-6" />, title: "Beginner Friendly", desc: "No prior trading knowledge needed. Simply select a trader and let the system work for you." },
              { icon: <Zap className="w-6 h-6" />, title: "Instant Execution", desc: "Trades are copied within milliseconds — ensuring you enter at the same price as the expert." },
              { icon: <Clock className="w-6 h-6" />, title: "Passive Income", desc: "Earn while you sleep. Copy trading works 24/7 without requiring your active involvement." }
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

      {/* SECTION 3 — TOP TRADER SHOWCASE */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container px-6 mx-auto">
          <motion.div {...fadeIn} className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-4">Top <span className="text-primary">Traders</span></h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">Follow verified professional traders with proven track records.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Global Master", roi: "+412%", win: "95%", risk: "Medium", followers: "2,340" },
              { name: "Strategy Pro", roi: "+345%", win: "92%", risk: "Low", followers: "1,890" },
              { name: "Alpha Growth", roi: "+289%", win: "90%", risk: "Medium", followers: "1,560" },
              { name: "Secure Trader", roi: "+196%", win: "98%", risk: "Low", followers: "3,100" }
            ].map((trader, i) => (
              <motion.div key={i} {...fadeIn} transition={{ delay: i * 0.1 }}>
                <Card className="bg-background border-gray-200 overflow-hidden hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
                  <CardContent className="p-7">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-11 h-11 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-bold text-foreground block">{trader.name}</span>
                        <span className="text-[10px] text-muted-foreground">{trader.followers} followers</span>
                      </div>
                    </div>
                    <div className="space-y-3 mb-5">
                      <div className="flex justify-between">
                        <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Total ROI</span>
                        <span className="text-sm font-extrabold text-emerald-500">{trader.roi}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Win Rate</span>
                        <span className="text-sm font-bold text-foreground">{trader.win}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Risk Level</span>
                        <Badge variant="outline" className="text-[10px] border-border">{trader.risk}</Badge>
                      </div>
                    </div>
                    <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                      <motion.div className="h-full bg-emerald-400 rounded-full" initial={{ width: 0 }} whileInView={{ width: trader.win }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.3 }} />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — BENEFITS */}
      <section className="py-20 md:py-28">
        <div className="container px-6 mx-auto">
          <motion.div {...fadeIn} className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-4">Benefits of <span className="text-primary">Copy Trading</span></h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">Why thousands of investors choose copy trading as their preferred strategy.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: <BookOpen className="w-6 h-6" />, title: "Beginner Friendly", desc: "Start investing without years of market study. Learn by observing professional decisions." },
              { icon: <Clock className="w-6 h-6" />, title: "Time Saving", desc: "No need to spend hours analyzing charts. The experts do the research for you." },
              { icon: <DollarSign className="w-6 h-6" />, title: "Passive Investing", desc: "Build wealth passively while maintaining full control over your allocated capital." },
              { icon: <PieChart className="w-6 h-6" />, title: "Portfolio Diversification", desc: "Copy multiple traders across different asset classes to spread risk effectively." },
              { icon: <Award className="w-6 h-6" />, title: "Learn From Pros", desc: "Study the strategies of top-performing traders and develop your own skills over time." }
            ].map((b, i) => (
              <motion.div key={i} {...fadeIn} transition={{ delay: i * 0.08 }} className="flex gap-5 p-7 rounded-2xl bg-muted/30 border border-gray-200 hover:border-primary/30 transition-all duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">{b.icon}</div>
                <div>
                  <h3 className="text-base font-bold text-foreground mb-2">{b.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — RISK MANAGEMENT */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container px-6 mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div className="lg:w-1/2" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Badge className="mb-4 bg-red-500/10 text-red-500 border-red-500/20 text-[10px] font-bold uppercase tracking-wider">Risk Management</Badge>
              <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mb-4 leading-tight">Smart <span className="text-primary">Risk Control</span></h2>
              <p className="text-muted-foreground text-sm mb-8 leading-relaxed">Protect your investments with advanced risk management tools built into every copy trade.</p>
              <div className="space-y-5">
                {[
                  { title: "Capital Management", desc: "Set maximum allocation limits per trader to control your exposure." },
                  { title: "Automatic Stop-Loss", desc: "Built-in protection that closes positions when losses hit your threshold." },
                  { title: "Diversification Rules", desc: "Copy multiple traders across different strategies to spread risk." },
                  { title: "Risk Level Filters", desc: "Choose traders based on verified risk scores — low, medium, or high." }
                ].map((r, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-xs font-extrabold shrink-0">0{i + 1}</div>
                    <div>
                      <h4 className="text-sm font-bold text-foreground">{r.title}</h4>
                      <p className="text-xs text-muted-foreground">{r.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div className="lg:w-1/2 w-full" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-background border border-gray-200 rounded-[2rem] p-8 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="w-7 h-7 text-primary" />
                  <h4 className="text-lg font-bold text-foreground">Risk Dashboard</h4>
                </div>
                <div className="grid grid-cols-2 gap-5 mb-6">
                  {[
                    { label: "Max Drawdown", value: "15%", color: "text-amber-500" },
                    { label: "Stop-Loss Active", value: "Yes", color: "text-emerald-500" },
                    { label: "Diversification", value: "4 Traders", color: "text-primary" },
                    { label: "Risk Score", value: "Low", color: "text-emerald-500" }
                  ].map((m, i) => (
                    <div key={i} className="p-4 rounded-xl border border-gray-200 bg-muted/20">
                      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{m.label}</span>
                      <div className={`text-lg font-extrabold ${m.color} mt-1`}>{m.value}</div>
                    </div>
                  ))}
                </div>
                <div className="p-4 bg-red-500/5 rounded-xl border border-red-500/10 text-center">
                  <p className="text-red-500 text-[11px] font-semibold italic">"Never invest more than you can afford to lose. Past performance is not a guarantee of future results."</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — COPY TRADING CTA */}
      <section className="py-20 md:py-28 px-6">
        <div className="container mx-auto">
          <div className="bg-hero rounded-[2.5rem] p-10 md:p-20 text-center relative overflow-hidden border border-gray-200/10">
            <div className="absolute inset-0 bg-primary/10 blur-[100px] pointer-events-none" />
            <div className="relative z-10">
              <motion.div {...fadeIn}>
                <h2 className="text-white text-2xl md:text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
                  Start Your Smart <br /><span className="text-emerald-400">Investment Journey</span>
                </h2>
                <p className="text-white/70 text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed font-medium">
                  Join thousands of smart investors earning passively with CryptoEdu's copy trading platform.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="rounded-full h-14 px-10 text-sm font-bold bg-primary text-primary-foreground hover:opacity-90 group">
                    Join Platform <Rocket className="ml-2 w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full h-14 px-10 text-sm font-bold border-white/20 bg-white/5 text-white hover:bg-white/10">
                    Explore Traders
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

export default CopyTrading;
