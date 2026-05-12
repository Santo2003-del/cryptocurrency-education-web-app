// Using Unsplash images for the Why Choose Us mobile features
const step1 = "https://images.unsplash.com/photo-1605792657660-596af9009e82?auto=format&fit=crop&w=600&q=80"; // Mobile Crypto App
const step2 = "https://images.unsplash.com/photo-1614028674026-a65e31bfd27c?auto=format&fit=crop&w=600&q=80"; // Analytics
const step3 = "https://images.unsplash.com/photo-1634024521007-197d1624c673?auto=format&fit=crop&w=600&q=80"; // Security Lock

const steps = [
  { img: step1 },
  { img: step2 },
  { img: step3 },
];

const HowItWorks = () => {
  return (
    <section className="py-24 px-6 bg-section-bg/40 relative">
      <div className="container mx-auto text-center max-w-5xl relative z-10">
        <span className="text-primary font-bold tracking-widest uppercase text-xs mb-3 block animate-in fade-in slide-in-from-bottom-2 duration-700">Why Choose Us</span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-foreground mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
          Everything you need to succeed in the digital economy
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, i) => {
            const whyUsTitles = ["Structured Learning", "Practical Trading", "Risk & Security"];
            const whyUsDesc = [
              "A linear 3-Level path designed from Beginner to Advanced for maximum retention.",
              "Real-world scenarios, spot trading, futures, and actionable technical analysis.",
              "Learn how to protect capital, avoid scams, and employ strict stop-loss strategies."
            ];

            return (
              <div key={i} className="flex flex-col items-center group animate-in fade-in slide-in-from-bottom-6 duration-1000" style={{ animationDelay: `${i * 150}ms` }}>
                <div className="bg-background rounded-3xl border border-border p-5 mb-8 w-full max-w-[280px] aspect-[3/4] flex items-center justify-center overflow-hidden shadow-xl shadow-black/5 group-hover:-translate-y-3 group-hover:shadow-2xl transition-all duration-500 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                  <img src={step.img} alt={whyUsTitles[i]} className="w-full h-full object-cover rounded-2xl transform group-hover:scale-[1.03] transition-transform duration-500" />
                </div>
                <h3 className="text-xl text-foreground mb-3 font-sans font-extrabold">{whyUsTitles[i]}</h3>
                <p className="text-sm text-muted-foreground max-w-[260px] leading-relaxed font-medium">{whyUsDesc[i]}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Decorative */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full z-0 -translate-y-1/2" />
    </section>
  );
};

export default HowItWorks;
