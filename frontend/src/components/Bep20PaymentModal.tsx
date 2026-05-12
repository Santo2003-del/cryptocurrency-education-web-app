import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import api from "@/services/api";
import { Loader2, ShieldCheck, Copy, Check } from "lucide-react";

interface Bep20PaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  course: {
    id: string;
    title: string;
    price: number;
  };
  onSuccess?: () => void;
}

const ADMIN_WALLET_ADDRESS = "0xf24adaDeF4a83322eC384Dc17377B19E390FbbFd";

const Bep20PaymentModal = ({ open, onOpenChange, course, onSuccess }: Bep20PaymentModalProps) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [status, setStatus] = useState<"idle" | "verifying" | "success">("idle");
  const [txHash, setTxHash] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(ADMIN_WALLET_ADDRESS);
    setCopied(true);
    toast.success("Address copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleVerify = async () => {
    if (!txHash || txHash.length < 60) {
      toast.error("Please enter a valid BSC Transaction Hash");
      return;
    }

    setIsProcessing(true);
    setStatus("verifying");

    try {
      // Call backend to verify and activate
      const response = await api.post("/payments/verify", {
        txHash: txHash.trim(),
        courseId: course.id
      });

      setStatus("success");
      toast.success(response.data.message || "Course purchased successfully!");

      if (onSuccess) onSuccess();
      setTimeout(() => onOpenChange(false), 3000);

    } catch (error: any) {
      console.error("Verification error:", error);
      toast.error(error.response?.data?.message || "Verification failed. Please check the TX Hash.");
      setStatus("idle");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!isProcessing) onOpenChange(v); }}>
      <DialogContent className="sm:max-w-[450px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            Manual Crypto Payment
          </DialogTitle>
          <DialogDescription>
            Purchase <strong>{course.title}</strong> by sending USDT (BEP20) to our secure address.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-6">
          <div className="bg-muted/50 rounded-xl p-4 border border-border space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Amount to Send</span>
              <span className="font-bold text-foreground text-lg">{course.price} USDT</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Network</span>
              <span className="text-xs bg-yellow-500/10 text-yellow-600 px-2 py-0.5 rounded-full font-bold uppercase tracking-tight">BNB Smart Chain (BEP20)</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Step 1: Send USDT to this Address</p>
            <div className="flex items-center gap-2 bg-background border border-border p-2 rounded-lg">
              <code className="text-[10px] font-mono flex-1 break-all px-2">{ADMIN_WALLET_ADDRESS}</code>
              <Button size="icon" variant="ghost" onClick={handleCopy} className="h-8 w-8 shrink-0">
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Step 2: Paste Transaction Hash (TXID)</p>
            <Input
              placeholder="0x..."
              value={txHash}
              onChange={(e) => setTxHash(e.target.value)}
              disabled={isProcessing || status === "success"}
              className="font-mono text-xs"
            />
            
            {status === "idle" && (
              <Button
                onClick={handleVerify}
                className="w-full h-11 rounded-xl font-bold shadow-lg shadow-primary/20"
                disabled={isProcessing || !txHash}
              >
                Verify Payment
              </Button>
            )}

            {status === "verifying" && (
              <div className="text-center py-2 space-y-2">
                <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
                <p className="text-sm font-medium">Verifying on Blockchain...</p>
              </div>
            )}

            {status === "success" && (
              <div className="text-center py-2 space-y-2 animate-in zoom-in-95">
                <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <p className="font-bold text-emerald-600">Payment Verified!</p>
                <p className="text-xs text-muted-foreground">Redirecting to your course...</p>
              </div>
            )}
          </div>

          <div className="bg-primary/5 rounded-lg p-3 border border-primary/10">
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              ⚠️ <strong>Important:</strong> Only send <strong>USDT</strong> via the <strong>BNB Smart Chain (BEP20)</strong>. Using any other network or token will result in permanent loss of funds.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default Bep20PaymentModal;
