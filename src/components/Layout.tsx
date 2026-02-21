import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Zap, 
  History, 
  Wallet, 
  User, 
  LogOut, 
  Menu, 
  X,
  Bell
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { auth } from "../lib/firebase";
import { useAuth } from "../contexts/AuthContext";
import { Logo } from "./Logo";

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Services", path: "/services", icon: Zap },
  { name: "Wallet", path: "/wallet", icon: Wallet },
  { name: "History", path: "/history", icon: History },
  { name: "Profile", path: "/profile", icon: User },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { profile } = useAuth();

  const handleLogout = async () => {
    await auth.signOut();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-bg-soft">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-72 bg-white border-r border-primary/5 p-6 sticky top-0 h-screen">
        <div className="mb-12 px-2">
          <Link to="/dashboard">
            <Logo />
          </Link>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 group",
                  isActive 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "text-text-main/60 hover:bg-primary/5 hover:text-primary"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "group-hover:scale-110 transition-transform")} />
                <span className="font-semibold">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <button
          onClick={handleLogout}
          className="flex items-center gap-4 px-4 py-3 rounded-2xl text-red-500 hover:bg-red-50 transition-all duration-300 mt-auto"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-semibold">Logout</span>
        </button>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden glass sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <Link to="/dashboard">
          <Logo />
        </Link>
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="p-2 rounded-xl bg-primary/5 text-primary"
        >
          <Menu className="w-6 h-6" />
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 z-[60] bg-white p-6 flex flex-col"
          >
            <div className="flex items-center justify-between mb-12">
              <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                <Logo />
              </Link>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                <X className="w-8 h-8 text-primary" />
              </button>
            </div>
            <nav className="flex-1 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-4 px-6 py-4 rounded-2xl text-lg font-bold",
                    location.pathname === item.path ? "bg-primary text-white" : "text-text-main/60"
                  )}
                >
                  <item.icon className="w-6 h-6" />
                  {item.name}
                </Link>
              ))}
            </nav>
            <button
              onClick={handleLogout}
              className="flex items-center gap-4 px-6 py-4 rounded-2xl text-red-500 font-bold mt-auto"
            >
              <LogOut className="w-6 h-6" />
              Logout
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">
        <header className="hidden md:flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl">Welcome back, {profile?.displayName?.split(' ')[0]}!</h1>
            <p className="text-text-main/50 font-medium">Manage your utilities seamlessly.</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-3 rounded-2xl bg-white border border-primary/5 text-primary hover:shadow-md transition-all">
              <Bell className="w-6 h-6" />
            </button>
            <div className="w-12 h-12 rounded-2xl gradient-hero p-[2px]">
              <div className="w-full h-full rounded-[22px] bg-white flex items-center justify-center overflow-hidden">
                <img 
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${profile?.uid}`} 
                  alt="Avatar" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </header>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
};
