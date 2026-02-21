import React, { useState } from "react";
import { 
  Wallet, 
  Copy, 
  CheckCircle2, 
  ArrowRight, 
  Info,
  Banknote
} from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../contexts/AuthContext";
import { cn, formatCurrency } from "../lib/utils";
import { doc, updateDoc, arrayUnion, increment } from "firebase/firestore";
import { db } from "../lib/firebase";

export const WalletPage: React.FC = () => {
  const { profile } = useAuth();
  const [copied, setCopied] = useState(false);
  const [fundAmount, setFundAmount] = useState("");
  const [funding, setFunding] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulateFunding = async () => {
    if (!profile || !fundAmount) return;
    setFunding(true);
    try {
      const amount = parseFloat(fundAmount);
      const userRef = doc(db, "users", profile.uid);
      const transaction = {
        id: Math.random().toString(36).substr(2, 9),
        type: "Credit",
        category: "Wallet Funding",
        amount: amount,
        status: "Success",
        reference: `FUND-${Date.now()}`,
        timestamp: Date.now(),
      };

      await updateDoc(userRef, {
        walletBalance: increment(amount),
        transactions: arrayUnion(transaction)
      });
      setFundAmount("");
      alert("Wallet funded successfully!");
    } catch (error) {
      console.error("Funding error:", error);
    } finally {
      setFunding(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Virtual Account Card */}
        <div className="space-y-6">
          <h2 className="text-2xl">Bank Transfer</h2>
          <div className="bg-white rounded-3xl p-8 border border-primary/5 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-5">
              <Banknote className="w-32 h-32 text-primary" />
            </div>
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-3 text-primary">
                <Info className="w-5 h-5" />
                <p className="text-sm font-bold">Instant Funding Account</p>
              </div>

              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-bg-soft border border-primary/5 group">
                  <p className="tracking-widest-labels mb-1">Bank Name</p>
                  <p className="text-xl font-black text-primary">{profile?.virtualAccount.bankName}</p>
                </div>

                <div className="p-5 rounded-2xl bg-bg-soft border border-primary/5 flex items-center justify-between group">
                  <div>
                    <p className="tracking-widest-labels mb-1">Account Number</p>
                    <p className="text-2xl font-black text-primary tracking-widest">{profile?.virtualAccount.accountNumber}</p>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(profile?.virtualAccount.accountNumber || "")}
                    className="p-3 rounded-xl bg-primary/5 text-primary hover:bg-primary hover:text-white transition-all"
                  >
                    {copied ? <CheckCircle2 className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-bg-soft border border-primary/5">
                  <p className="tracking-widest-labels mb-1">Account Name</p>
                  <p className="text-xl font-black text-primary uppercase">DATAHUB / {profile?.displayName}</p>
                </div>
              </div>

              <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10">
                <p className="text-xs text-text-main/60 font-medium leading-relaxed">
                  Funds sent to this account will be automatically credited to your DataHub wallet within 2-5 minutes.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Manual Simulation (For Demo) */}
        <div className="space-y-6">
          <h2 className="text-2xl">Quick Funding (Demo)</h2>
          <div className="bg-white rounded-3xl p-8 border border-primary/5 shadow-xl">
            <div className="space-y-6">
              <p className="text-text-main/50 font-medium">
                Use this section to simulate a successful bank transfer for testing purposes.
              </p>

              <div className="space-y-2">
                <label className="tracking-widest-labels ml-1">Amount to Fund (₦)</label>
                <input
                  type="number"
                  value={fundAmount}
                  onChange={(e) => setFundAmount(e.target.value)}
                  placeholder="e.g. 5000"
                  className="w-full bg-bg-soft border border-primary/5 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-primary/20 font-bold text-lg"
                />
              </div>

              <button
                onClick={handleSimulateFunding}
                disabled={funding || !fundAmount}
                className="w-full gradient-hero text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {funding ? "Processing..." : "Fund Wallet Now"}
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-3 gap-3">
                {[1000, 2000, 5000].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setFundAmount(amt.toString())}
                    className="py-3 rounded-xl border border-primary/10 font-bold text-primary hover:bg-primary/5 transition-colors"
                  >
                    +₦{amt.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
