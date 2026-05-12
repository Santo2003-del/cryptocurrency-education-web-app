import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, MapPin, Phone } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="bg-hero mx-4 md:mx-6 mt-4 rounded-3xl overflow-hidden relative shadow-2xl animate-in fade-in duration-700 slide-in-from-bottom-4">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=2000&q=80" alt="Office" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-hero via-hero/80 to-transparent" />
        </div>
        <div className="container mx-auto px-6 md:px-12 py-12 md:py-20 text-center relative z-10">
          <h1 className="text-hero-foreground text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-2 duration-700 delay-150">Contact Us</h1>
          <p className="text-hero-foreground/80 text-sm md:text-lg max-w-2xl mx-auto font-medium animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            Have questions about the Master Program? We're here to help you get started on your crypto journey.
          </p>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="animate-in fade-in slide-in-from-left-8 duration-700 delay-300">
              <h2 className="text-3xl text-foreground mb-8 font-sans font-extrabold">Get in Touch</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0 border border-primary/20">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-lg mb-1">Email</p>
                    <p className="text-base text-muted-foreground">support@cryptoedu.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0 border border-primary/20">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-lg mb-1">Phone</p>
                    <p className="text-base text-muted-foreground">+1 (800) 123-CRYPTO</p>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0 border border-primary/20">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-lg mb-1">Headquarters</p>
                    <p className="text-base text-muted-foreground">Digital Innovation Hub<br />Dubai, UAE</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-card rounded-3xl border border-border p-8 shadow-2xl shadow-black/5 animate-in fade-in slide-in-from-right-8 duration-700 delay-500">
              <form className="space-y-6">
                <div>
                  <label className="text-sm font-bold text-foreground block mb-2">Name</label>
                  <input type="text" className="w-full bg-background border border-border rounded-xl px-5 py-3.5 text-base text-foreground outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium" placeholder="Your name" />
                </div>
                <div>
                  <label className="text-sm font-bold text-foreground block mb-2">Email</label>
                  <input type="email" className="w-full bg-background border border-border rounded-xl px-5 py-3.5 text-base text-foreground outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="text-sm font-bold text-foreground block mb-2">Message</label>
                  <textarea rows={4} className="w-full bg-background border border-border rounded-xl px-5 py-3.5 text-base text-foreground outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none font-medium" placeholder="How can we help you?" />
                </div>
                <button type="submit" className="w-full bg-primary text-primary-foreground py-4 rounded-xl text-lg font-bold hover:bg-primary/90 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/30 transition-all">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
