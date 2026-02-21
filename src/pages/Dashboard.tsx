import React, { useState, useEffect } from "react";
import { 
  Plus, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Zap, 
  Smartphone, 
  Wifi, 
  Tv, 
  Lightbulb,
  ChevronRight,
  Sparkles,
  Wallet,
  History as HistoryIcon
} from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../contexts/AuthContext";
import { formatCurrency, formatDate, cn } from "../lib/utils";
import { getFinancialTip } from "../services/geminiService";
import { Link } from "react-router-dom";

export const Dashboard: React.FC = () => {
  const { profile } = useAuth();
  const [aiTip, setAiTip] = useState<string>("Loading your personalized financial tip...");

  useEffect(() => {
    if (profile) {
      getFinancialTip(profile.walletBalance, profile.kycStatus).then(setAiTip);
    }
  }, [profile]);

  const quickActions = [
    { name: "Airtime", icon: Smartphone, color: "bg-blue-500", path: "/services" },
    { name: "Data", icon: Wifi, color: "bg-green-500", path: "/services" },
    { name: "Electricity", icon: Lightbulb, color: "bg-yellow-500", path: "/services" },
    { name: "Cable TV", icon: Tv, color: "bg-purple-500", path: "/services" },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Balance Card */}
      <motion.div 
        whileHover={{ scale: 1.01 }}
        className="gradient-hero rounded-3xl p-8 text-white shadow-2xl shadow-primary/30 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/20 rounded-full -ml-20 -mb-20 blur-2xl" />
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="tracking-widest-labels text-white/70 mb-1">Total Balance</p>
              <h2 className="text-4xl md:text-5xl font-black">{formatCurrency(profile?.walletBalance || 0)}</h2>
            </div>
            <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/30">
              <span className="text-sm font-bold">{profile?.kycStatus} Account</span>
            </div>
          </div>

          <div className="flex gap-4">
            <Link 
              to="/wallet"
              className="flex-1 bg-white text-primary px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-secondary hover:text-white transition-all duration-300"
            >
              <Plus className="w-5 h-5" />
              Fund Wallet
            </Link>
            <Link 
              to="/services"
              className="flex-1 bg-white/20 backdrop-blur-md text-white px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-white/30 transition-all duration-300 border border-white/20"
            >
              <ArrowUpRight className="w-5 h-5" />
              Pay Bills
            </Link>
          </div>
        </div>
      </motion.div>

      {/* AI Financial Tip */}
      <div className="bg-white rounded-3xl p-6 border border-primary/5 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <Sparkles className="w-12 h-12 text-primary" />
        </div>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl gradient-accent flex items-center justify-center shrink-0">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <div>
            <p className="tracking-widest-labels text-primary mb-1">AI Financial Advisor</p>
            <p className="text-text-main/80 font-medium leading-relaxed italic">
              "{aiTip}"
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl">Quick Services</h3>
            <Link to="/services" className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Link 
                key={action.name}
                to={action.path}
                className="bg-white p-6 rounded-3xl border border-primary/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center gap-4 group"
              >
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform", action.color)}>
                  <action.icon className="w-7 h-7" />
                </div>
                <span className="font-bold text-sm">{action.name}</span>
              </Link>
            ))}
          </div>

          {/* Virtual Account Info */}
          <div className="bg-white rounded-3xl p-8 border border-primary/5 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl">Funding Account</h3>
              <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center">
                <Wallet className="text-primary w-5 h-5" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-2xl bg-bg-soft border border-primary/5">
                <p className="tracking-widest-labels mb-1">Bank Name</p>
                <p className="text-lg font-black text-primary">{profile?.virtualAccount.bankName}</p>
              </div>
              <div className="p-4 rounded-2xl bg-bg-soft border border-primary/5">
                <p className="tracking-widest-labels mb-1">Account Number</p>
                <p className="text-lg font-black text-primary tracking-widest">{profile?.virtualAccount.accountNumber}</p>
              </div>
            </div>
            <p className="mt-4 text-xs text-text-main/40 font-medium">
              Transfer funds to this account to top up your DataHub wallet instantly.
            </p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl">Recent Activity</h3>
            <Link to="/history" className="text-primary font-bold text-sm hover:underline">
              History
            </Link>
          </div>
          <div className="bg-white rounded-3xl border border-primary/5 shadow-sm divide-y divide-primary/5">
            {profile?.transactions && profile.transactions.length > 0 ? (
              profile.transactions
                .sort((a: any, b: any) => b.timestamp - a.timestamp)
                .slice(0, 5)
                .map((t: any) => (
                  <div key={t.id} className="p-5 flex items-center gap-4 hover:bg-bg-soft transition-colors cursor-pointer first:rounded-t-3xl last:rounded-b-3xl">
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
                      t.type === "Credit" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                    )}>
                      {t.type === "Credit" ? <ArrowDownLeft className="w-6 h-6" /> : <ArrowUpRight className="w-6 h-6" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm truncate">{t.category}</p>
                      <p className="text-xs text-text-main/40 font-medium">{formatDate(t.timestamp)}</p>
                    </div>
                    <div className="text-right">
                      <p className={cn("font-black text-sm", t.type === "Credit" ? "text-green-600" : "text-text-main")}>
                        {t.type === "Credit" ? "+" : "-"}{formatCurrency(t.amount)}
                      </p>
                      <p className={cn(
                        "text-[10px] font-bold uppercase tracking-wider",
                        t.status === "Success" ? "text-green-500" : "text-yellow-500"
                      )}>
                        {t.status}
                      </p>
                    </div>
                  </div>
                ))
            ) : (
              <div className="p-10 text-center opacity-30">
                <HistoryIcon className="w-12 h-12 mx-auto mb-2" />
                <p className="font-bold text-sm">No recent activity</p>
              </div>
            )}
            {profile?.transactions && profile.transactions.length > 0 && (
              <div className="p-4 text-center">
                <Link to="/history" className="text-xs font-bold text-primary/60 hover:text-primary transition-colors">
                  View all transactions
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
