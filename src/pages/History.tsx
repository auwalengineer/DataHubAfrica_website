import React, { useState, useEffect } from "react";
import { 
  Search, 
  Filter, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Download,
  Calendar
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { formatCurrency, formatDate, cn } from "../lib/utils";
import { Transaction } from "../types";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";

export const HistoryPage: React.FC = () => {
  const { profile } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (profile) {
      const unsub = onSnapshot(doc(db, "users", profile.uid), (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          setTransactions((data.transactions || []).sort((a: any, b: any) => b.timestamp - a.timestamp));
        }
      });
      return () => unsub();
    }
  }, [profile]);

  const filteredTransactions = transactions.filter(t => 
    t.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.reference.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <h2 className="text-3xl">Transaction History</h2>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-primary/5 rounded-xl font-bold text-sm text-primary hover:shadow-md transition-all">
            <Calendar className="w-4 h-4" />
            Last 30 Days
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl font-bold text-sm hover:shadow-lg transition-all">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-primary/5 shadow-xl overflow-hidden">
        <div className="p-6 border-bottom border-primary/5 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-main/30" />
            <input
              type="text"
              placeholder="Search by category or reference..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-bg-soft border border-primary/5 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 font-semibold"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-bg-soft border border-primary/5 rounded-2xl font-bold text-text-main/60 hover:text-primary transition-all">
            <Filter className="w-5 h-5" />
            Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-bg-soft/50 border-y border-primary/5">
                <th className="px-6 py-4 tracking-widest-labels">Transaction</th>
                <th className="px-6 py-4 tracking-widest-labels">Reference</th>
                <th className="px-6 py-4 tracking-widest-labels">Date & Time</th>
                <th className="px-6 py-4 tracking-widest-labels">Status</th>
                <th className="px-6 py-4 tracking-widest-labels text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((t) => (
                  <tr key={t.id} className="hover:bg-bg-soft transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                          t.type === "Credit" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                        )}>
                          {t.type === "Credit" ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                        </div>
                        <span className="font-bold text-sm">{t.category}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-xs font-mono text-text-main/40 group-hover:text-primary transition-colors">{t.reference}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-xs font-medium text-text-main/60">{formatDate(t.timestamp)}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider",
                        t.status === "Success" ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"
                      )}>
                        {t.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <span className={cn(
                        "font-black text-sm",
                        t.type === "Credit" ? "text-green-600" : "text-text-main"
                      )}>
                        {t.type === "Credit" ? "+" : "-"}{formatCurrency(t.amount)}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center gap-4 opacity-20">
                      <Search className="w-16 h-16" />
                      <p className="font-bold">No transactions found</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
