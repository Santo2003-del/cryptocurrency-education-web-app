import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Check, Copy } from "lucide-react";

interface CryptoPayModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  planName?: string;
}

const cryptoOptions = [
  {
    symbol: "USDT",
    name: "Tether (USDT)",
    network: "TRC-20",
    address: "TXqH4v8Gk9kEP4JFyfDcN1rP9mUBfVz3N2",
    icon: "💵",
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    symbol: "BTC",
    name: "Bitcoin (BTC)",
    network: "Bitcoin Network",
    address: "bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4",
    icon: "₿",
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    symbol: "BNB",
    name: "Binance Coin (BNB)",
    network: "BEP-20",
    address: "0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18",
    icon: "◆",
    color: "bg-yellow-500/10 text-yellow-600",
  },
];

const CryptoPayModal = ({ open, onOpenChange, planName }: CryptoPayModalProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedCrypto = cryptoOptions.find((c) => c.symbol === selected);

  const handleCopy = (address: string) => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { onOpenChange(v); setSelected(null); }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-sans">Buy with Crypto</DialogTitle>
          <DialogDescription>
            {planName ? `Pay for the ${planName} plan using cryptocurrency.` : "Select a cryptocurrency to pay with."}
          </DialogDescription>
        </DialogHeader>

        {!selected ? (
          <div className="space-y-3 mt-2">
            {cryptoOptions.map((crypto) => (
              <button
                key={crypto.symbol}
                onClick={() => setSelected(crypto.symbol)}
                className="w-full flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:bg-muted transition-colors text-left"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${crypto.color}`}>
                  {crypto.icon}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground text-sm">{crypto.name}</p>
                  <p className="text-xs text-muted-foreground">{crypto.network}</p>
                </div>
                <span className="text-xs text-muted-foreground">→</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${selectedCrypto?.color}`}>
                {selectedCrypto?.icon}
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">{selectedCrypto?.name}</p>
                <p className="text-xs text-muted-foreground">{selectedCrypto?.network}</p>
              </div>
            </div>

            <div>
              <p className="text-xs text-muted-foreground mb-1">Send payment to this address:</p>
              <div className="flex items-center gap-2 bg-muted rounded-lg p-3">
                <code className="text-xs text-foreground flex-1 break-all">{selectedCrypto?.address}</code>
                <button
                  onClick={() => handleCopy(selectedCrypto?.address || "")}
                  className="flex-shrink-0 w-8 h-8 rounded-md bg-background border border-border flex items-center justify-center hover:bg-accent transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5 text-muted-foreground" />}
                </button>
              </div>
            </div>

            <div className="bg-primary/5 rounded-lg p-3">
              <p className="text-xs text-muted-foreground">
                ⚠️ Please send the exact amount to the address above. After payment, your plan will be activated within 30 minutes.
              </p>
            </div>

            <button
              onClick={() => setSelected(null)}
              className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Choose a different currency
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CryptoPayModal;
