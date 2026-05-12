import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { prepareContractCall, sendTransaction } from "thirdweb";
import { useActiveAccount, ConnectButton } from "thirdweb/react";
import { client, chain, USDT_CONTRACT, ADMIN_WALLET_ADDRESS } from "@/lib/thirdweb";
import api from "@/services/api";
import {
  Loader2,
  ShieldCheck,
  Wallet,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

interface ThirdwebPaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  course: {
    id: string;
    title: string;
    price: number;
  };
  onSuccess?: () => void;
}

const ThirdwebPaymentModal = ({
  open,
  onOpenChange,
  course,
  onSuccess,
}: ThirdwebPaymentModalProps) => {
  const account = useActiveAccount();
  const [isTransferring, setIsTransferring] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "transferring" | "recording" | "success" | "error"
  >("idle");
  const [txHashResult, setTxHashResult] = useState("");

  const handlePayment = async () => {
    if (!account?.address) {
      toast.error("Please connect your wallet first");
      return;
    }

    setIsTransferring(true);
    setStatus("transferring");

    try {
      // Convert price to wei (18 decimals for USDT on BSC)
      const amountInWei = BigInt(Math.floor(course.price * 1e18));

      // Prepare the USDT transfer transaction
      const tx = prepareContractCall({
        contract: USDT_CONTRACT,
        method: "function transfer(address to, uint256 value) returns (bool)",
        params: [ADMIN_WALLET_ADDRESS, amountInWei],
      });

      // Execute via user's connected wallet
      const result = await sendTransaction({
        account,
        transaction: tx,
      });

      const hash = result.transactionHash;
      if (!hash) throw new Error("Transaction failed on blockchain");

      setTxHashResult(hash);
      toast.success("✅ USDT transferred successfully!");

      // Record the payment on backend
      setStatus("recording");

      const response = await api.post("/payments/verify", {
        txHash: hash,
        courseId: course.id,
      });

      setStatus("success");
      toast.success(response.data.message || "Course purchased successfully!");

      if (onSuccess) onSuccess();

      // Auto-close after success
      setTimeout(() => {
        onOpenChange(false);
        setStatus("idle");
        setTxHashResult("");
      }, 4000);
    } catch (err: any) {
      console.error("Payment error:", err);
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Transaction failed. Please try again.";

      // Check for common errors
      if (message.includes("user rejected") || message.includes("denied")) {
        toast.error("Transaction was rejected by wallet");
      } else if (message.includes("insufficient")) {
        toast.error("Insufficient USDT balance in your wallet");
      } else {
        toast.error(message);
      }

      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    } finally {
      setIsTransferring(false);
    }
  };

  const resetModal = () => {
    if (!isTransferring) {
      setStatus("idle");
      setTxHashResult("");
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={resetModal}>
      <DialogContent className="sm:max-w-[480px] p-0 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-6 pb-4">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2.5 text-lg">
              <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              Secure Crypto Payment
            </DialogTitle>
            <DialogDescription className="mt-2">
              Purchase{" "}
              <strong className="text-foreground">{course.title}</strong> using
              USDT (BEP20) directly from your wallet.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="px-6 pb-6 space-y-5">
          {/* Payment Details Card */}
          <div className="bg-muted/40 rounded-2xl p-4 border border-border/50 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Amount to Pay
              </span>
              <span className="font-black text-foreground text-xl">
                {course.price}{" "}
                <span className="text-sm font-bold text-primary">USDT</span>
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Network</span>
              <span className="text-xs bg-yellow-500/10 text-yellow-600 px-3 py-1 rounded-full font-bold uppercase tracking-tight border border-yellow-500/20">
                BNB Smart Chain (BEP20)
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Receiving</span>
              <span className="text-[10px] font-mono text-muted-foreground bg-background px-2 py-1 rounded-lg border border-border">
                {ADMIN_WALLET_ADDRESS.substring(0, 8)}...
                {ADMIN_WALLET_ADDRESS.substring(
                  ADMIN_WALLET_ADDRESS.length - 6
                )}
              </span>
            </div>
          </div>

          {/* Wallet Connection */}
          {!account?.address ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-amber-600 bg-amber-500/10 px-4 py-3 rounded-xl border border-amber-500/20">
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                <p className="text-xs font-medium">
                  Connect your wallet to proceed with the payment.
                </p>
              </div>

              <div className="flex justify-center">
                <ConnectButton
                  client={client}
                  chain={chain}
                  theme="dark"
                  connectButton={{
                    label: "Connect Wallet",
                    style: {
                      background: "#1a1a2e",
                      color: "#ffffff",
                      borderRadius: "12px",
                      padding: "12px 24px",
                      fontSize: "13px",
                      fontWeight: "700",
                      width: "100%",
                      border: "1px solid rgba(255,255,255,0.1)",
                    },
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">

              {/* Status: Idle - Show Pay Button */}
              {status === "idle" && (
                <button
                  onClick={handlePayment}
                  disabled={isTransferring}
                  className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-bold text-sm hover:opacity-90 transition-all hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Pay {course.price} USDT Now
                </button>
              )}

              {/* Status: Transferring */}
              {status === "transferring" && (
                <div className="text-center py-6 space-y-3 animate-in fade-in zoom-in-95">
                  <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto" />
                  <div>
                    <p className="font-bold text-foreground">
                      Sending USDT...
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Please approve the transaction in your wallet
                    </p>
                  </div>
                </div>
              )}

              {/* Status: Recording on backend */}
              {status === "recording" && (
                <div className="text-center py-6 space-y-3 animate-in fade-in zoom-in-95">
                  <Loader2 className="w-10 h-10 animate-spin text-blue-500 mx-auto" />
                  <div>
                    <p className="font-bold text-foreground">
                      Verifying on Blockchain...
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Recording transaction and activating your course
                    </p>
                  </div>
                </div>
              )}

              {/* Status: Success */}
              {status === "success" && (
                <div className="text-center py-6 space-y-3 animate-in fade-in zoom-in-95">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="font-black text-emerald-600 text-lg">
                      Payment Successful!
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Your course has been activated.
                    </p>
                  </div>
                  {txHashResult && (
                    <a
                      href={`https://bscscan.com/tx/${txHashResult}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline font-medium"
                    >
                      View Transaction{" "}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              )}

              {/* Status: Error */}
              {status === "error" && (
                <div className="text-center py-4 space-y-3 animate-in fade-in zoom-in-95">
                  <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <p className="font-bold text-red-600">Transaction Failed</p>
                  <p className="text-xs text-muted-foreground">
                    Please try again or check your wallet.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Security Notice */}
          <div className="bg-primary/5 rounded-xl p-3 border border-primary/10">
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              ⚠️ <strong>Security:</strong> Only send{" "}
              <strong>USDT</strong> via the{" "}
              <strong>BNB Smart Chain (BEP20)</strong>. Using any other
              network or token will result in permanent loss of funds. Your
              payment goes directly to the admin wallet. No private keys are
              ever exposed.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ThirdwebPaymentModal;
