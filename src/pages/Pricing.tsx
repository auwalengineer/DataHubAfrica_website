import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Check, 
  Zap, 
  Smartphone, 
  Wifi, 
  Lightbulb, 
  Tv,
  ChevronRight,
  Info,
  Clock
} from "lucide-react";
import { PublicNavbar } from "../components/PublicNavbar";
import { Footer } from "../components/Footer";
import { cn, formatCurrency } from "../lib/utils";

export const Pricing: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"data" | "utility">("data");
  const [activeNetwork, setActiveNetwork] = useState<"mtn" | "airtel" | "glo" | "9mobile">("mtn");

  const dataPlans = {
    mtn: [
      { size: "1GB", price: 250, validity: "30 Days", type: "SME" },
      { size: "2GB", price: 500, validity: "30 Days", type: "SME" },
      { size: "5GB", price: 1250, validity: "30 Days", type: "SME" },
      { size: "10GB", price: 2500, validity: "30 Days", type: "SME" },
      { size: "20GB", price: 5000, validity: "30 Days", type: "SME" },
      { size: "40GB", price: 10000, validity: "30 Days", type: "SME" },
    ],
    airtel: [
      { size: "1GB", price: 280, validity: "30 Days", type: "CG" },
      { size: "2GB", price: 560, validity: "30 Days", type: "CG" },
      { size: "5GB", price: 1400, validity: "30 Days", type: "CG" },
      { size: "10GB", price: 2800, validity: "30 Days", type: "CG" },
    ],
    glo: [
      { size: "1.35GB", price: 450, validity: "30 Days", type: "Gift" },
      { size: "2.9GB", price: 900, validity: "30 Days", type: "Gift" },
      { size: "5.8GB", price: 1800, validity: "30 Days", type: "Gift" },
    ],
    "9mobile": [
      { size: "1GB", price: 400, validity: "30 Days", type: "Gift" },
      { size: "2GB", price: 800, validity: "30 Days", type: "Gift" },
      { size: "5GB", price: 2000, validity: "30 Days", type: "Gift" },
    ]
  };

  const utilities = [
    { name: "Airtime", fee: "0%", icon: Smartphone, desc: "Buy airtime at face value with no extra charges." },
    { name: "Electricity", fee: "₦100", icon: Lightbulb, desc: "Flat convenience fee for all electricity discos." },
    { name: "Cable TV", icon: Tv, fee: "₦50", desc: "Minimal service charge for DStv, GOtv & StarTimes." },
    { name: "Wallet Funding", icon: Zap, fee: "Free", desc: "No charges for funding your wallet via bank transfer." },
  ];

  return (
    <div className="bg-bg-soft min-h-screen">
      <PublicNavbar />
      
      <div className="pt-32 pb-20 md:pt-48 md:pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h1 className="text-5xl md:text-6xl mb-6">Transparent <span className="text-primary">Pricing</span>.</h1>
            <p className="text-xl text-text-main/60 font-medium leading-relaxed">
              We offer the most competitive rates in the market. No hidden charges, no surprises. Just pure value for your money.
            </p>
          </div>

          {/* Pricing Tabs */}
          <div className="flex justify-center mb-12">
            <div className="bg-white p-2 rounded-3xl border border-primary/5 shadow-sm flex gap-2">
              <button 
                onClick={() => setActiveTab("data")}
                className={cn(
                  "px-8 py-3 rounded-2xl font-black text-sm transition-all",
                  activeTab === "data" ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-text-main/40 hover:text-primary"
                )}
              >
                Data Bundles
              </button>
              <button 
                onClick={() => setActiveTab("utility")}
                className={cn(
                  "px-8 py-3 rounded-2xl font-black text-sm transition-all",
                  activeTab === "utility" ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-text-main/40 hover:text-primary"
                )}
              >
                Utility Fees
              </button>
            </div>
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {activeTab === "data" ? (
              <div className="space-y-12">
                {/* Network Selector */}
                <div className="flex flex-wrap justify-center gap-4">
                  {Object.keys(dataPlans).map((network) => (
                    <button
                      key={network}
                      onClick={() => setActiveNetwork(network as any)}
                      className={cn(
                        "px-6 py-3 rounded-2xl font-black text-sm border transition-all uppercase tracking-widest",
                        activeNetwork === network 
                          ? "bg-white border-primary text-primary shadow-xl scale-105" 
                          : "bg-white border-primary/5 text-text-main/40 hover:border-primary/20"
                      )}
                    >
                      {network}
                    </button>
                  ))}
                </div>

                {/* Data Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {dataPlans[activeNetwork].map((plan, i) => (
                    <div 
                      key={i}
                      className="bg-white p-8 rounded-[40px] border border-primary/5 shadow-sm hover:shadow-2xl transition-all duration-500 group"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center group-hover:gradient-hero group-hover:text-white transition-all">
                          <Wifi className="w-7 h-7" />
                        </div>
                        <span className="px-4 py-1.5 rounded-full bg-bg-soft text-text-main/40 text-[10px] font-black uppercase tracking-widest border border-primary/5">
                          {plan.type}
                        </span>
                      </div>
                      <h3 className="text-4xl font-black mb-2">{plan.size}</h3>
                      <p className="text-text-main/40 font-bold mb-6 flex items-center gap-2">
                        <Clock className="w-4 h-4" /> {plan.validity}
                      </p>
                      <div className="pt-6 border-t border-primary/5 flex items-center justify-between">
                        <span className="text-2xl font-black text-primary">{formatCurrency(plan.price)}</span>
                        <button className="p-3 rounded-xl bg-primary/5 text-primary hover:bg-primary hover:text-white transition-all">
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {utilities.map((u, i) => (
                  <div key={i} className="bg-white p-10 rounded-[40px] border border-primary/5 shadow-sm text-center space-y-6">
                    <div className="w-20 h-20 rounded-[32px] bg-primary/5 text-primary flex items-center justify-center mx-auto">
                      <u.icon className="w-10 h-10" />
                    </div>
                    <div>
                      <h3 className="text-2xl mb-2">{u.name}</h3>
                      <p className="text-sm text-text-main/60 font-medium leading-relaxed">{u.desc}</p>
                    </div>
                    <div className="pt-6 border-t border-primary/5">
                      <p className="text-[10px] font-black uppercase tracking-widest text-text-main/40 mb-1">Service Fee</p>
                      <p className="text-3xl font-black text-primary">{u.fee}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Info Box */}
          <div className="mt-20 bg-primary/5 rounded-[40px] p-10 border border-primary/10 flex flex-col md:flex-row items-center gap-8">
            <div className="w-20 h-20 rounded-3xl gradient-hero flex items-center justify-center shrink-0 shadow-xl shadow-primary/20">
              <Info className="text-white w-10 h-10" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h4 className="text-2xl font-black mb-2">Wholesale Pricing Available</h4>
              <p className="text-text-main/60 font-medium leading-relaxed">
                Are you a reseller? We offer special wholesale rates for high-volume users. Contact our sales team to upgrade your account to a reseller status and enjoy even lower prices.
              </p>
            </div>
            <button className="gradient-hero text-white px-10 py-5 rounded-3xl font-black text-lg shadow-xl shadow-primary/20 hover:shadow-2xl transition-all whitespace-nowrap">
              Contact Sales
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
