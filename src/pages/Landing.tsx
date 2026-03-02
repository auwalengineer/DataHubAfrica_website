import React from "react";
import { motion } from "motion/react";
import { 
  Zap, 
  ShieldCheck, 
  Clock, 
  Smartphone, 
  Wifi, 
  Lightbulb, 
  Tv, 
  ArrowRight,
  CheckCircle2,
  Star,
  Users,
  Globe
} from "lucide-react";
import { Link } from "react-router-dom";
import { PublicNavbar } from "../components/PublicNavbar";
import { Footer } from "../components/Footer";
import { cn } from "../lib/utils";

export const Landing: React.FC = () => {
  const features = [
    {
      title: "Instant Delivery",
      desc: "Our systems are automated to deliver your value immediately after payment.",
      icon: Zap,
      color: "text-yellow-500",
      bg: "bg-yellow-50"
    },
    {
      title: "Secure Payments",
      desc: "We use bank-grade encryption to ensure your transactions are always safe.",
      icon: ShieldCheck,
      color: "text-primary",
      bg: "bg-primary/5"
    },
    {
      title: "24/7 Support",
      desc: "Our dedicated support team is always available to assist you with any issues.",
      icon: Clock,
      color: "text-secondary",
      bg: "bg-secondary/5"
    }
  ];

  const services = [
    { name: "Airtime", icon: Smartphone, desc: "Top up your phone instantly across all networks." },
    { name: "Data Bundles", icon: Wifi, desc: "Cheap data plans for MTN, Airtel, Glo, and 9mobile." },
    { name: "Electricity", icon: Lightbulb, desc: "Pay your prepaid and postpaid electricity bills." },
    { name: "Cable TV", icon: Tv, desc: "Renew your DStv, GOtv, and StarTimes subscriptions." }
  ];

  return (
    <div className="bg-bg-soft">
      <PublicNavbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] gradient-hero rounded-full blur-[120px] opacity-10 -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] gradient-accent rounded-full blur-[100px] opacity-10 -ml-24 -mb-24" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs font-black text-primary uppercase tracking-widest">Nigeria's #1 Utility Hub</span>
              </div>
              <h1 className="text-5xl md:text-7xl mb-8 leading-[1.1]">
                Empowering Your <span className="text-primary">Digital Life</span> in Africa.
              </h1>
              <p className="text-xl text-text-main/60 font-medium mb-10 max-w-lg leading-relaxed">
                The fastest way to pay for utilities. Airtime, Data, Electricity, and Cable TV—all in one place, delivered instantly.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link 
                  to="/register" 
                  className="w-full sm:w-auto gradient-hero text-white px-10 py-5 rounded-3xl font-black text-lg shadow-2xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
                >
                  Get Started for Free
                  <ArrowRight className="w-6 h-6" />
                </Link>
                <Link 
                  to="/pricing" 
                  className="w-full sm:w-auto bg-white text-primary px-10 py-5 rounded-3xl font-black text-lg border border-primary/10 hover:bg-primary/5 transition-all text-center"
                >
                  View Pricing
                </Link>
              </div>
              
              <div className="mt-12 flex items-center gap-6">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-bg-soft">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="User" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-accent">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-sm font-bold text-text-main/60">Trusted by 50,000+ Nigerians</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 bg-white rounded-[40px] p-4 shadow-2xl border border-primary/5">
                <img 
                  src="https://ais-pre-i7wuu6kiibls57rlhts7uj-33871598091.europe-west3.run.app/api/images/83" 
                  alt="App Preview" 
                  className="rounded-[32px] w-full object-cover aspect-[4/5]"
                />
                <div className="absolute -bottom-10 -left-10 glass p-6 rounded-3xl shadow-2xl border border-white/50 max-w-[240px]">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl gradient-hero flex items-center justify-center">
                      <Zap className="text-white w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-primary uppercase tracking-widest">Instant</p>
                      <p className="font-black">Value Delivery</p>
                    </div>
                  </div>
                  <p className="text-xs text-text-main/60 font-bold">Your transaction was successful. Value has been sent to 08012345678.</p>
                </div>
              </div>
              {/* Decorative circles */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-primary/5 rounded-full scale-125 -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: "Active Users", value: "50K+", icon: Users },
              { label: "Transactions", value: "1M+", icon: Zap },
              { label: "Countries", value: "1", icon: Globe },
              { label: "Success Rate", value: "99.9%", icon: CheckCircle2 },
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-4xl font-black text-primary">{stat.value}</h3>
                <p className="text-sm font-bold text-text-main/40 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="about" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl mb-6">Why Choose DataHub?</h2>
            <p className="text-lg text-text-main/60 font-medium">We've built a platform that prioritizes speed, security, and simplicity for all your utility needs.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[40px] border border-primary/5 shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-8", f.bg)}>
                  <f.icon className={cn("w-8 h-8", f.color)} />
                </div>
                <h3 className="text-2xl mb-4">{f.title}</h3>
                <p className="text-text-main/60 font-medium leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-[120px] -ml-48 -mt-48" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-[120px] -mr-48 -mb-48" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl mb-8 leading-tight">All Your Bills, <br />One Powerful App.</h2>
              <p className="text-xl text-white/70 font-medium mb-12 leading-relaxed">
                Stop jumping between different apps. DataHub Africa brings all your utility providers under one roof with a seamless experience.
              </p>
              <div className="space-y-6">
                {services.map((s, i) => (
                  <div key={i} className="flex items-start gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all shrink-0">
                      <s.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="text-xl font-black mb-1">{s.name}</h4>
                      <p className="text-white/60 font-medium">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-3xl rounded-[40px] p-8 border border-white/20">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-black">Quick Recharge</h3>
                    <Zap className="text-accent w-6 h-6" />
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                      <p className="text-[10px] uppercase font-black tracking-widest text-white/40 mb-2">Select Service</p>
                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-xl bg-white text-primary flex items-center justify-center shadow-lg"><Smartphone className="w-6 h-6" /></div>
                        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center"><Wifi className="w-6 h-6" /></div>
                        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center"><Lightbulb className="w-6 h-6" /></div>
                      </div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                      <p className="text-[10px] uppercase font-black tracking-widest text-white/40 mb-2">Phone Number</p>
                      <p className="text-lg font-black">0801 234 5678</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                      <p className="text-[10px] uppercase font-black tracking-widest text-white/40 mb-2">Amount</p>
                      <p className="text-2xl font-black">₦5,000.00</p>
                    </div>
                  </div>
                  <button className="w-full bg-white text-primary py-5 rounded-3xl font-black text-lg shadow-2xl transition-all hover:scale-[1.02]">
                    Proceed to Payment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="max-w-5xl mx-auto px-6">
          <div className="gradient-hero rounded-[60px] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/30">
            <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-[100px] -ml-32 -mt-32" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary rounded-full blur-[100px] -mr-32 -mb-32" />
            </div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl mb-8 leading-tight">Ready to Simplify <br />Your Utilities?</h2>
              <p className="text-xl text-white/70 font-medium mb-12 max-w-2xl mx-auto">
                Join thousands of Nigerians who trust DataHub Africa for their daily utility needs. Sign up in less than 2 minutes.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link 
                  to="/register" 
                  className="w-full sm:w-auto bg-white text-primary px-12 py-6 rounded-3xl font-black text-xl shadow-2xl hover:scale-105 transition-all"
                >
                  Create Free Account
                </Link>
                <Link 
                  to="/login" 
                  className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white px-12 py-6 rounded-3xl font-black text-xl border border-white/20 hover:bg-white/20 transition-all"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
