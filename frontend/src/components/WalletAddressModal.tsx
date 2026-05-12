import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import api from "@/services/api";
import { Loader2, Wallet } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface WalletAddressModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const WalletAddressModal = ({ open, onOpenChange }: WalletAddressModalProps) => {
  const { user, checkAuth } = useAuth();
  const [address, setAddress] = useState(user?.walletAddress || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!address || address.trim().length !== 42 || !address.startsWith("0x")) {
      toast.error("Please enter a valid BEP20 (BSC) wallet address starting with 0x");
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post("/wallet-address", { walletAddress: address.trim() });
      await checkAuth();
      toast.success("Wallet address updated successfully");
      onOpenChange(false);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update wallet address");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-primary" />
            Manage Wallet Address
          </DialogTitle>
          <DialogDescription>
            Enter your BEP20 (Binance Smart Chain) wallet address for withdrawals and verification.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <label htmlFor="wallet" className="text-sm font-medium">Wallet Address (BEP20)</label>
            <Input
              id="wallet"
              placeholder="0x..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="font-mono text-xs"
            />
          </div>
          
          <div className="bg-primary/5 p-3 rounded-lg border border-primary/10">
            <p className="text-[11px] text-muted-foreground">
              <strong>Note:</strong> Ensure this is a BEP20 compatible address. Using the wrong network may result in loss of funds during withdrawals.
            </p>
          </div>

          <DialogFooter>
            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Wallet Address"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default WalletAddressModal;
