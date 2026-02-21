import React from "react";
import { 
  User, 
  Shield, 
  Bell, 
  Lock, 
  ChevronRight, 
  Camera,
  BadgeCheck
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { cn } from "../lib/utils";

export const Profile: React.FC = () => {
  const { profile } = useAuth();

  const sections = [
    {
      title: "Account Settings",
      items: [
        { name: "Personal Information", icon: User, desc: "Update your name and email" },
        { name: "KYC Verification", icon: BadgeCheck, desc: "Verify your identity for higher limits", status: profile?.kycStatus },
        { name: "Security", icon: Lock, desc: "Change password and 2FA" },
      ]
    },
    {
      title: "Preferences",
      items: [
        { name: "Notifications", icon: Bell, desc: "Manage your alerts" },
        { name: "Privacy", icon: Shield, desc: "Control your data visibility" },
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl p-8 border border-primary/5 shadow-xl flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 gradient-hero opacity-5 rounded-full -mr-20 -mt-20 blur-3xl" />
        
        <div className="relative">
          <div className="w-32 h-32 rounded-3xl gradient-hero p-1">
            <div className="w-full h-full rounded-[28px] bg-white flex items-center justify-center overflow-hidden">
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${profile?.uid}`} 
                alt="Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-xl shadow-lg hover:scale-110 transition-transform">
            <Camera className="w-5 h-5" />
          </button>
        </div>

        <div className="text-center md:text-left flex-1">
          <h2 className="text-3xl mb-1">{profile?.displayName}</h2>
          <p className="text-text-main/50 font-medium mb-4">{profile?.email}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            <span className="px-4 py-1.5 rounded-full bg-primary/5 text-primary text-xs font-black uppercase tracking-wider border border-primary/10">
              {profile?.kycStatus} Account
            </span>
            <span className="px-4 py-1.5 rounded-full bg-green-50 text-green-600 text-xs font-black uppercase tracking-wider border border-green-100">
              Active
            </span>
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sections.map((section) => (
          <div key={section.title} className="space-y-4">
            <h3 className="tracking-widest-labels ml-2">{section.title}</h3>
            <div className="bg-white rounded-3xl border border-primary/5 shadow-sm divide-y divide-primary/5 overflow-hidden">
              {section.items.map((item) => (
                <button 
                  key={item.name}
                  className="w-full p-6 flex items-center gap-4 hover:bg-bg-soft transition-all group text-left"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/5 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm">{item.name}</p>
                    <p className="text-xs text-text-main/40 font-medium">{item.desc}</p>
                  </div>
                  {item.status && (
                    <span className={cn(
                      "text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md",
                      item.status === "Verified" ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"
                    )}>
                      {item.status}
                    </span>
                  )}
                  <ChevronRight className="w-5 h-5 text-primary/20 group-hover:text-primary transition-colors" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Danger Zone */}
      <div className="p-8 rounded-3xl border border-red-100 bg-red-50/30">
        <h3 className="text-red-600 font-black mb-2">Danger Zone</h3>
        <p className="text-sm text-red-500/70 font-medium mb-6">Once you delete your account, there is no going back. Please be certain.</p>
        <button className="px-6 py-3 bg-white border border-red-200 text-red-600 rounded-2xl font-bold text-sm hover:bg-red-600 hover:text-white transition-all">
          Delete Account
        </button>
      </div>
    </div>
  );
};
