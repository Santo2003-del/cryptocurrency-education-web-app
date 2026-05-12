import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { 
  Bot, 
  Shield, 
  TrendingUp, 
  BarChart3, 
  Activity, 
  DollarSign, 
  Users,
  CheckCircle2,
  ArrowRight,
  Zap,
  Globe,
  Lock,
  Cpu,
  BrainCircuit,
  Rocket
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const ForexCopyTrading = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Forex & Copy Trading | CryptoEdu";
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen bg-background selection:bg-primary/30">
      <Navbar />

      {/* Hero Section - Matching Home Page Theme */}
      <section className="bg-hero mx-4 md:mx-6 mt-4 rounded-[2.5rem] overflow-hidden relative border border-gray-200/10">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 blur-[120px] rounded-full" />
        </div>

        <div className="container mx-auto px-6 md:px-12 py-16 md:py-24 relative z-10 text-center lg:text-left">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="flex-1 max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Badge className="mb-6 bg-white/10 text-white border-white/20 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em]">
                  Forex & Copy Trading
                </Badge>
                <h1 className="text-white text-2xl md:text-3xl lg:text-4xl font-black leading-tight mb-4 tracking-tight">
                  Automated Trading <br />
                  <span className="text-emerald-400">Integrated with CryptoEdu</span>
                </h1>
                <p className="text-white/80 text-sm md:text-base mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">
                  Take your learning to the next level. Use CryptoEdu's advanced forex bots and copy professional strategies directly within our ecosystem.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
                  <Button size="lg" className="rounded-full px-10 h-16 text-base font-black bg-primary text-primary-foreground hover:opacity-90 transition-opacity group">
                    Get Started Now
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full px-10 h-16 text-base font-black border-white/20 bg-white/5 text-white hover:bg-white/10 backdrop-blur-md">
                    Explore Our Bots
                  </Button>
                </div>

                <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 border-t border-white/10 pt-10 max-w-2xl mx-auto lg:mx-0">
                  <div className="text-left">
                    <span className="block text-2xl font-black text-white">98%</span>
                    <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold">Accuracy</span>
                  </div>
                  <div className="text-left">
                    <span className="block text-2xl font-black text-white">24/7</span>
                    <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold">Uptime</span>
                  </div>
                  <div className="text-left">
                    <span className="block text-2xl font-black text-white">15k+</span>
                    <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold">Traders</span>
                  </div>
                  <div className="text-left">
                    <span className="block text-2xl font-black text-white">0.1s</span>
                    <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold">Speed</span>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <motion.div 
              className="hidden lg:block flex-1 max-w-[400px]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-8 relative">
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/20 blur-3xl rounded-full" />
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center">
                        <Bot className="w-6 h-6 text-white" />
                      </div>
                      <span className="font-black text-white text-sm">Bot Engine</span>
                    </div>
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-none text-[10px]">Active</Badge>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-primary" 
                        animate={{ width: ["20%", "80%", "50%", "95%"] }}
                        transition={{ duration: 8, repeat: Infinity }}
                      />
                    </div>
                    <div className="h-2 w-3/4 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-emerald-400" 
                        animate={{ width: ["10%", "60%", "30%", "85%"] }}
                        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
                      />
                    </div>
                  </div>
                  <div className="pt-4 flex justify-between items-end">
                    <div>
                      <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Daily Profit</span>
                      <div className="text-2xl font-black text-emerald-400">+$2,450</div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Win Rate</span>
                      <div className="text-lg font-black text-white">92.4%</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content Area - Matching Home Theme */}
      <section className="py-24">
        <div className="container px-6 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-lg md:text-2xl font-black mb-4">Why Choose <span className="text-primary">Automation?</span></h2>
            <p className="text-zinc-500 text-xs md:text-sm">Apply what you've learned in our courses. We bridge the gap between theory and real-world automated profit.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { 
                icon: <Globe className="w-6 h-6" />, 
                title: "Global Liquidity", 
                desc: "Access the world's largest financial market with 24/7 automated trade execution." 
              },
              { 
                icon: <Zap className="w-6 h-6" />, 
                title: "Instant Execution", 
                desc: "Institutional-grade speeds ensure you never miss a market movement or profit target." 
              },
              { 
                icon: <Shield className="w-6 h-6" />, 
                title: "Security First", 
                desc: "Your capital is protected by military-grade encryption and automated risk management." 
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                {...fadeIn}
                transition={{ delay: idx * 0.1 }}
                className="group p-8 rounded-[1.5rem] bg-muted/30 border border-gray-200"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  {item.icon}
                </div>
                <h3 className="text-lg font-black text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Manual vs Auto Comparison - NEW SECTION */}
      <section className="py-24">
        <div className="container px-6 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-lg md:text-2xl font-black mb-4">Manual vs <span className="text-primary">Automated Trading</span></h2>
            <p className="text-zinc-500 text-xs md:text-sm">Understand how CryptoEdu's automation gives you the ultimate edge in the markets.</p>
          </div>
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-6">
            <div className="flex-1 p-8 rounded-2xl border border-gray-200 bg-muted/20 opacity-80">
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-6 h-6 text-zinc-400" />
                <h3 className="text-base font-black text-foreground">Manual Trading</h3>
              </div>
              <ul className="space-y-4">
                {[
                  { text: "Emotion-driven decisions under pressure", type: "negative" },
                  { text: "Limited to screen time and physical stamina", type: "negative" },
                  { text: "Slower reaction to sudden market spikes", type: "negative" },
                  { text: "Difficulty managing multiple pairs simultaneously", type: "negative" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-xs text-muted-foreground">
                    <span className="text-red-400 font-bold">✕</span>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 p-8 rounded-2xl border border-primary/20 bg-primary/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-primary text-white text-[9px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
                CryptoEdu Edge
              </div>
              <div className="flex items-center gap-3 mb-6">
                <Bot className="w-6 h-6 text-primary" />
                <h3 className="text-base font-black text-foreground">CryptoEdu Automation</h3>
              </div>
              <ul className="space-y-4">
                {[
                  { text: "100% logic-based execution using course strategies" },
                  { text: "24/7 scanning and trading without fatigue" },
                  { text: "Millisecond execution on high-probability setups" },
                  { text: "Effortlessly monitors 50+ pairs concurrently" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-xs font-medium text-foreground">
                    <span className="text-primary font-bold">✓</span>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* AI Bot Details */}
      <section className="py-24 bg-muted/30">
        <div className="container px-6 mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xl md:text-2xl font-black text-foreground mb-4 leading-tight">CryptoEdu <span className="text-primary">AI Bots</span></h2>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                Our proprietary algorithms are designed to complement the strategies taught in our premium courses, executing trades with zero human error.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "Automated Scanning",
                  "Fast Execution",
                  "Smart AI Analysis",
                  "Emotion-Free Trading",
                  "Risk Management",
                  "Real-time Monitoring"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="text-base font-bold text-foreground/80">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="lg:w-1/2 w-full"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-background border border-gray-200 rounded-[2.5rem] p-10">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white">
                      <Activity className="w-7 h-7" />
                    </div>
                    <span className="font-black text-xl text-foreground tracking-tight">Bot Analytics</span>
                  </div>
                  <Badge variant="outline" className="border-border text-muted-foreground">Live Feed</Badge>
                </div>
                
                <div className="space-y-8">
                  <div className="flex justify-between items-end border-b border-border pb-6">
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Total Success</span>
                      <div className="text-4xl font-black text-primary">94.2%</div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Active Trades</span>
                      <div className="text-2xl font-black text-foreground">1,280</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-8 pt-2">
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Daily ROI</span>
                      <div className="text-2xl font-black text-emerald-500">+12.4%</div>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Monthly Avg</span>
                      <div className="text-2xl font-black text-foreground">+245%</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Copy Trading - Same Layout but Theme Adjusted */}
      <section className="py-24">
        <div className="container px-6 mx-auto">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-20">
            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xl md:text-2xl font-black text-foreground mb-4 leading-tight">Copy Trade <span className="text-primary">Experts</span></h2>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                Follow the top graduates and mentors from CryptoEdu. Mirror their moves and succeed as a community.
              </p>
              
              <ul className="space-y-5 mb-12">
                {[
                  "Passive trading experience",
                  "Learn from the best in the industry",
                  "Diversify across multiple strategies",
                  "Complete control over your funds"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                    <span className="text-lg font-bold text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Button size="lg" className="rounded-full h-16 px-10 text-base font-black bg-primary text-primary-foreground hover:opacity-90">
                Start Copy Trading
              </Button>
            </motion.div>

            <motion.div 
              className="lg:w-1/2 w-full grid grid-cols-1 sm:grid-cols-2 gap-6"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              {[
                { name: "Global Master", roi: "+412%", win: "95%" },
                { name: "Strategy Pro", roi: "+345%", win: "92%" },
                { name: "Alpha Growth", roi: "+289%", win: "90%" },
                { name: "Secure Trader", roi: "+196%", win: "98%" }
              ].map((trader, i) => (
                <Card key={i} className="bg-muted/30 border-gray-200 overflow-hidden shadow-none">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                        <Users className="w-6 h-6" />
                      </div>
                      <span className="font-black text-lg text-foreground">{trader.name}</span>
                    </div>
                    <div className="flex justify-between items-end">
                      <div>
                        <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Total ROI</span>
                        <div className="text-3xl font-black text-emerald-500">{trader.roi}</div>
                      </div>
                      <Badge className="bg-emerald-500/10 text-emerald-500 border-none text-[10px] font-black">WIN {trader.win}</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Performance - NEW SECTION */}
      <section className="py-24 bg-muted/30">
        <div className="container px-6 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-xl md:text-2xl font-black mb-4">Live <span className="text-primary">Community</span> Performance</h2>
            <p className="text-zinc-500 text-sm">Real-time performance metrics from our active trading community.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: "Community Profit", value: "+$12.4M", trend: "+12% this month" },
              { label: "Active Copiers", value: "8,420", trend: "+450 this week" },
              { label: "Avg. ROI", value: "18.5%", trend: "Per active user" },
              { label: "Success Rate", value: "94%", trend: "Last 1,000 trades" }
            ].map((stat, i) => (
              <div key={i} className="p-6 rounded-2xl border border-gray-200 bg-background text-center">
                <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{stat.label}</span>
                <div className="text-2xl font-black text-foreground mt-1">{stat.value}</div>
                <div className="text-[10px] text-emerald-500 font-bold mt-1">{stat.trend}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrated Learning Path - NEW SECTION */}
      <section className="py-24">
        <div className="container px-6 mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2">
              <h2 className="text-xl md:text-2xl font-black text-foreground mb-4">Your <span className="text-primary">Integrated</span> Learning Path</h2>
              <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
                We believe in learning before earning. Our integrated path ensures you understand the "why" before the "how".
              </p>
              <div className="space-y-6">
                {[
                  { title: "Fundamental Course", desc: "Learn market mechanics in our base curriculum." },
                  { title: "Strategy Workshop", desc: "Deep dive into technical analysis with mentors." },
                  { title: "Bot Configuration", desc: "Apply your logic to our AI bot parameters." },
                  { title: "Community Mirroring", desc: "Copy trades from the community you've learned with." }
                ].map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-black shrink-0">0{i+1}</div>
                    <div>
                      <h4 className="text-sm font-bold text-foreground">{step.title}</h4>
                      <p className="text-xs text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 p-8 border border-gray-200 rounded-[2rem] bg-muted/20">
              <div className="flex items-center gap-4 mb-6">
                <BrainCircuit className="w-8 h-8 text-primary" />
                <h4 className="text-lg font-black text-foreground">Knowledge Integration</h4>
              </div>
              <p className="text-xs text-muted-foreground mb-6">Our bots aren't just "black boxes". They are extensions of the CryptoEdu curriculum, allowing you to see your education in action.</p>
              <Button size="sm" variant="outline" className="w-full rounded-xl text-xs font-bold">Read the Whitepaper</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features - RE-ADDED */}
      <section className="py-24 bg-primary text-white">
        <div className="container px-6 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-lg md:text-2xl font-black mb-4">The <span className="text-white">CryptoEdu</span> Advantage</h2>
            <p className="text-white/80 text-xs md:text-sm">Integrated tools designed for our community members.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <BrainCircuit className="w-5 h-5" />, title: "AI Signals", desc: "Predictive algorithms for market direction." },
              { icon: <Lock className="w-5 h-5" />, title: "Bank Security", desc: "Military-grade protection for your capital." },
              { icon: <Activity className="w-5 h-5" />, title: "Live Analytics", desc: "Real-time tracking of every single trade." },
              { icon: <Zap className="w-5 h-5" />, title: "Ultra Fast", desc: "Execution speeds faster than a blink." },
              { icon: <Cpu className="w-5 h-5" />, title: "Smart Logic", desc: "Adaptive strategies for any market state." },
              { icon: <Shield className="w-5 h-5" />, title: "Auto-Stop", desc: "Built-in protection against volatility." },
              { icon: <Globe className="w-5 h-5" />, title: "Multi-Market", desc: "Trade global pairs with zero lag." },
              { icon: <Rocket className="w-5 h-5" />, title: "Rapid Growth", desc: "Designed to scale your portfolio fast." }
            ].map((feature, i) => (
              <div key={i} className="p-5 rounded-xl bg-white border border-gray-100 text-black shadow-sm">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-3">
                  {feature.icon}
                </div>
                <h4 className="text-xs font-bold mb-1">{feature.title}</h4>
                <p className="text-gray-500 text-[10px] leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Disclosure - RE-ADDED */}
      <section className="py-24 bg-background">
        <div className="container px-6 mx-auto">
          <div className="max-w-3xl mx-auto p-8 rounded-2xl border border-gray-200 bg-muted/20 text-center">
            <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center text-red-500 mx-auto mb-4">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-base font-black mb-3">Security & Risk Disclaimer</h3>
            <p className="text-muted-foreground text-xs leading-relaxed mb-4">
              Trading involves significant risk to your invested capital. We provide high-end tools to manage these risks, but users must trade responsibly.
            </p>
            <div className="p-3 bg-red-500/5 rounded-lg border border-red-500/10 text-red-500 text-[10px] font-bold tracking-wide italic">
              "Never invest more than you can afford to lose. Past performance of AI bots or professional traders is not a guarantee of future results."
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action - Themed Box */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <div className="bg-hero rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden border border-gray-200/10">
            <div className="absolute inset-0 bg-primary/10 blur-[100px] pointer-events-none" />
            <div className="relative z-10">
              <h2 className="text-white text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-[1.2]">
                Your Future in <br /><span className="text-emerald-400">CryptoEdu Automation</span>
              </h2>
              <p className="text-white/70 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed font-medium">
                Apply your course knowledge today. Start your journey with the power of CryptoEdu's professional AI bots.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button size="lg" className="rounded-full h-20 px-12 text-xl font-black bg-primary text-primary-foreground hover:opacity-90 group">
                  Get Started Now
                  <Rocket className="ml-3 w-8 h-8 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" className="rounded-full h-20 px-12 text-xl font-black border-white/20 bg-white/5 text-white hover:bg-white/10">
                  Contact Expert
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ForexCopyTrading;
