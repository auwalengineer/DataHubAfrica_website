import React, { useState } from "react";
import { 
  Smartphone, 
  Wifi, 
  Lightbulb, 
  Tv, 
  ChevronRight, 
  ArrowLeft,
  CheckCircle2,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn, formatCurrency } from "../lib/utils";
import { useAuth } from "../contexts/AuthContext";
import { doc, updateDoc, arrayUnion, increment } from "firebase/firestore";
import { db } from "../lib/firebase";

const categories = [
  { id: "airtime", name: "Airtime", icon: Smartphone, color: "bg-blue-500" },
  { id: "data", name: "Data", icon: Wifi, color: "bg-green-500" },
  { id: "electricity", name: "Electricity", icon: Lightbulb, color: "bg-yellow-500" },
  { id: "cable", name: "Cable TV", icon: Tv, color: "bg-purple-500" },
];

const providers: Record<string, any[]> = {
  airtime: [
    { id: "mtn", name: "MTN", logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/New-mtn-logo.jpg" },
    { id: "airtel", name: "Airtel", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Airtel_logo-01.png/800px-Airtel_logo-01.png" },
    { id: "glo", name: "Glo", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/7/77/Globacom_Limited_Logo.svg/1200px-Globacom_Limited_Logo.svg.png" },
    { id: "9mobile", name: "9mobile", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/9mobile_Logo.svg/1200px-9mobile_Logo.svg.png" },
  ],
  data: [
    { id: "mtn-data", name: "MTN Data", logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/New-mtn-logo.jpg" },
    { id: "airtel-data", name: "Airtel Data", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Airtel_logo-01.png/800px-Airtel_logo-01.png" },
  ],
  electricity: [
    { id: "ikedc", name: "Ikeja Electric", logo: "https://www.ikejaelectric.com/wp-content/uploads/2016/03/IE-Logo.png" },
    { id: "ekedc", name: "Eko Electric", logo: "https://ekedp.com/img/logo.png" },
  ],
  cable: [
    { id: "dstv", name: "DStv", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/DStv_logo.svg/1200px-DStv_logo.svg.png" },
    { id: "gotv", name: "GOtv", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/3/3e/GOtv_logo.svg/1200px-GOtv_logo.svg.png" },
  ]
};

export const Services: React.FC = () => {
  const { profile } = useAuth();
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [selectedProvider, setSelectedProvider] = useState<any>(null);
  const [amount, setAmount] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePurchase = async () => {
    if (!profile) return;
    const numAmount = parseFloat(amount);
    if (numAmount > profile.walletBalance) {
      alert("Insufficient balance");
      return;
    }

    setLoading(true);
    try {
      const userRef = doc(db, "users", profile.uid);
      const transaction = {
        id: Math.random().toString(36).substr(2, 9),
        type: "Debit",
        category: selectedCategory.name,
        amount: numAmount,
        status: "Success",
        reference: `DH-${Date.now()}`,
        timestamp: Date.now(),
      };

      await updateDoc(userRef, {
        walletBalance: increment(-numAmount),
        transactions: arrayUnion(transaction)
      });

      setSuccess(true);
    } catch (error) {
      console.error("Purchase error:", error);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStep(1);
    setSelectedCategory(null);
    setSelectedProvider(null);
    setAmount("");
    setPhoneNumber("");
    setSuccess(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-10 text-center shadow-xl border border-primary/5"
          >
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h2 className="text-3xl mb-2">Payment Successful!</h2>
            <p className="text-text-main/50 font-medium mb-8">
              Your {selectedCategory?.name} purchase of {formatCurrency(parseFloat(amount))} was successful.
            </p>
            <button 
              onClick={reset}
              className="w-full gradient-hero text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-primary/20"
            >
              Back to Services
            </button>
          </motion.div>
        ) : (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            {step > 1 && (
              <button 
                onClick={() => setStep(step - 1)}
                className="flex items-center gap-2 text-primary font-bold hover:underline"
              >
                <ArrowLeft className="w-5 h-5" /> Back
              </button>
            )}

            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-3xl">Select Service</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setStep(2);
                      }}
                      className="bg-white p-6 rounded-3xl border border-primary/5 hover:shadow-xl transition-all flex items-center gap-4 group"
                    >
                      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg", cat.color)}>
                        <cat.icon className="w-7 h-7" />
                      </div>
                      <div className="text-left">
                        <p className="font-black text-lg">{cat.name}</p>
                        <p className="text-xs text-text-main/40 font-bold uppercase tracking-wider">Instant Delivery</p>
                      </div>
                      <ChevronRight className="w-6 h-6 ml-auto text-primary/20 group-hover:text-primary transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-3xl">Select Provider</h2>
                <div className="grid grid-cols-2 gap-4">
                  {providers[selectedCategory.id].map((provider) => (
                    <button
                      key={provider.id}
                      onClick={() => {
                        setSelectedProvider(provider);
                        setStep(3);
                      }}
                      className="bg-white p-6 rounded-3xl border border-primary/5 hover:shadow-xl transition-all flex flex-col items-center gap-4 group"
                    >
                      <div className="w-20 h-20 rounded-2xl overflow-hidden border border-primary/5 p-2 bg-bg-soft">
                        <img src={provider.logo} alt={provider.name} className="w-full h-full object-contain" />
                      </div>
                      <span className="font-bold">{provider.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <div className="flex items-center gap-4 bg-white p-6 rounded-3xl border border-primary/5">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border border-primary/5 p-2 bg-bg-soft">
                    <img src={selectedProvider.logo} alt={selectedProvider.name} className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="text-xl">{selectedProvider.name}</h3>
                    <p className="text-primary font-bold">{selectedCategory.name}</p>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-8 border border-primary/5 space-y-6">
                  <div className="space-y-2">
                    <label className="tracking-widest-labels ml-1">Phone Number / Meter ID</label>
                    <input
                      type="text"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="e.g. 08012345678"
                      className="w-full bg-bg-soft border border-primary/5 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-primary/20 font-bold text-lg"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="tracking-widest-labels ml-1">Amount (₦)</label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Min ₦100"
                      className="w-full bg-bg-soft border border-primary/5 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-primary/20 font-bold text-lg"
                    />
                  </div>

                  <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-bold text-text-main/60">Wallet Balance</span>
                      <span className="text-sm font-black text-primary">{formatCurrency(profile?.walletBalance || 0)}</span>
                    </div>
                    <div className="w-full h-1 bg-primary/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary" 
                        style={{ width: `${Math.min(100, ((profile?.walletBalance || 0) / 10000) * 100)}%` }} 
                      />
                    </div>
                  </div>

                  <button
                    onClick={handlePurchase}
                    disabled={loading || !amount || !phoneNumber}
                    className="w-full gradient-hero text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:translate-y-0"
                  >
                    {loading ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      <>Pay {amount ? formatCurrency(parseFloat(amount)) : "Now"}</>
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
