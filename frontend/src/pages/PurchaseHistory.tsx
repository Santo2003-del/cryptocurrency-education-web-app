import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import api from "@/services/api";
import { Loader2, ExternalLink, ShieldCheck, AlertCircle } from "lucide-react";
import { format } from "date-fns";

const PurchaseHistory = () => {
  const [purchases, setPurchases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const response = await api.get("/payments/my-purchases");
        setPurchases(response.data);
      } catch (error) {
        console.error("Failed to load purchases");
      } finally {
        setLoading(false);
      }
    };
    fetchPurchases();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="container mx-auto px-6 py-12 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-black tracking-tight mb-2">Purchase <span className="text-primary">History</span></h1>
          <p className="text-muted-foreground">Track your crypto course payments and transaction status.</p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
            <p className="font-medium">Loading your transactions...</p>
          </div>
        ) : purchases.length > 0 ? (
          <div className="grid gap-6">
            {purchases.map((purchase) => (
              <div key={purchase._id} className="bg-card rounded-2xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <ShieldCheck className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{purchase.courseId?.title || 'Unknown Course'}</h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-2">
                        {format(new Date(purchase.createdAt), "PPP p")}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:flex md:items-center gap-6 md:gap-12">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1 font-bold">Amount</p>
                      <p className="font-black text-foreground">{purchase.amount} USDT</p>
                    </div>
                    
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1 font-bold">Status</p>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                        purchase.status === 'success' 
                          ? 'bg-emerald-500/10 text-emerald-600' 
                          : purchase.status === 'pending'
                          ? 'bg-amber-500/10 text-amber-600'
                          : 'bg-red-500/10 text-red-600'
                      }`}>
                        {purchase.status.charAt(0).toUpperCase() + purchase.status.slice(1)}
                      </span>
                    </div>

                    <div className="col-span-2 md:col-span-1">
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1 font-bold">Transaction</p>
                      <a 
                        href={`https://testnet.bscscan.com/tx/${purchase.txHash}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline flex items-center gap-1.5 font-medium truncate max-w-[150px]"
                      >
                        {purchase.txHash.substring(0, 10)}... <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-muted/20 rounded-3xl border border-dashed border-border">
            <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h3 className="font-bold text-lg mb-1">No purchases found</h3>
            <p className="text-muted-foreground text-sm">You haven't purchased any courses yet.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default PurchaseHistory;
