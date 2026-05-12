import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
// Blog thumbnails matching Crypto theme
const blogThumb1 = "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=600&q=80"; // Bitcoin Trading Setup
const blogThumb2 = "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=80"; // Stock charts
const blogThumb3 = "https://images.unsplash.com/photo-1642403711604-3908e90960ce?auto=format&fit=crop&w=600&q=80"; // Coins floating
const blogThumb4 = "https://images.unsplash.com/photo-1621264448270-9ef00e88a935?auto=format&fit=crop&w=600&q=80"; // Crypto monitoring
const blogThumb5 = "https://images.unsplash.com/photo-1640458240527-6f27eabe8368?auto=format&fit=crop&w=600&q=80"; // Wallet app
const blogThumb6 = "https://images.unsplash.com/photo-1634586720560-d5c61d450133?auto=format&fit=crop&w=600&q=80"; // Security/padlock

const posts = [
  { img: blogThumb1, date: "Jan 15, 2024", title: "The Future of DeFi in 2024", excerpt: "Explore how decentralized finance is reshaping the global banking landscape.", category: "Education" },
  { img: blogThumb2, date: "Feb 3, 2024", title: "Top 5 Trading Strategies for Bear Markets", excerpt: "Stay profitable even when the overall cryptocurrency market is down.", category: "Trading" },
  { img: blogThumb3, date: "Feb 20, 2024", title: "Understanding Candlestick Patterns", excerpt: "Practical tips to read market sentiment directly from the charts.", category: "Tips" },
  { img: blogThumb4, date: "Mar 1, 2024", title: "How to Build a Diversified Crypto Portfolio", excerpt: "A step-by-step guide to risk management and asset allocation.", category: "Investing" },
  { img: blogThumb5, date: "Mar 10, 2024", title: "What Are Smart Contracts?", excerpt: "The science behind self-executing code on the Ethereum network.", category: "Technology" },
  { img: blogThumb6, date: "Mar 18, 2024", title: "Hardware Wallets vs Hot Wallets", excerpt: "Learn the fundamentals of crypto security and protecting your assets.", category: "Security" },
];

const Blog = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="bg-hero mx-4 md:mx-6 mt-4 rounded-3xl overflow-hidden relative shadow-2xl animate-in fade-in duration-700 slide-in-from-bottom-4">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <img src="https://images.unsplash.com/photo-1639754390580-2e7437267698?auto=format&fit=crop&w=2000&q=80" alt="Market Data" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-hero via-hero/80 to-transparent" />
        </div>
        <div className="container mx-auto px-6 md:px-12 py-12 md:py-20 text-center relative z-10">
          <h1 className="text-hero-foreground text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-2 duration-700 delay-150">Market Insights</h1>
          <p className="text-hero-foreground/80 text-sm md:text-lg max-w-2xl mx-auto font-medium animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            Stay updated with the latest trends in cryptocurrency, trading psychology, and blockchain technology.
          </p>
        </div>
      </section>

      <section className="py-12 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <article key={i} className="bg-card rounded-2xl border border-border overflow-hidden group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 animate-in fade-in slide-in-from-bottom-8" style={{ animationDelay: `${i * 100}ms`, animationDuration: '800ms' }}>
                <div className="relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300 z-10" />
                  <img src={post.img} alt={post.title} className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[10px] uppercase tracking-widest text-primary font-bold bg-primary/10 px-3 py-1 rounded-full">{post.category}</span>
                    <span className="text-xs text-muted-foreground font-medium">{post.date}</span>
                  </div>
                  <h3 className="font-bold text-foreground text-xl mb-3 font-sans group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
