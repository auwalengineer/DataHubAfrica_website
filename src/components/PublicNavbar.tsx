import React from "react";
import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { useAuth } from "../contexts/AuthContext";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const PublicNavbar: React.FC = () => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/#services" },
    { name: "Pricing", path: "/pricing" },
    { name: "About", path: "/#about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-white/80 backdrop-blur-md border-b border-primary/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/">
          <Logo />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className="text-sm font-bold text-text-main/70 hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <Link 
              to="/dashboard" 
              className="gradient-hero text-white px-6 py-2.5 rounded-2xl font-black text-sm shadow-lg shadow-primary/20 hover:shadow-xl transition-all"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="text-sm font-bold text-primary px-4 py-2 hover:bg-primary/5 rounded-xl transition-all">
                Login
              </Link>
              <Link 
                to="/register" 
                className="gradient-hero text-white px-6 py-2.5 rounded-2xl font-black text-sm shadow-lg shadow-primary/20 hover:shadow-xl transition-all"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 text-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-primary/5 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-bold text-text-main/70"
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-primary/5" />
              <div className="flex flex-col gap-4">
                {user ? (
                  <Link 
                    to="/dashboard" 
                    className="gradient-hero text-white py-4 rounded-2xl font-black text-center"
                  >
                    Dashboard
                  </Link>
                ) : (
                  <>
                    <Link to="/login" className="text-center font-bold text-primary py-2">
                      Login
                    </Link>
                    <Link 
                      to="/register" 
                      className="gradient-hero text-white py-4 rounded-2xl font-black text-center"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
