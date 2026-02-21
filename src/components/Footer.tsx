import React from "react";
import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-primary/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <Logo />
            <p className="text-text-main/60 font-medium leading-relaxed">
              DataHub Africa is Nigeria's most reliable utility hub. We provide instant delivery for Airtime, Data, Electricity, and Cable TV subscriptions at the best rates.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-xl bg-primary/5 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-black mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "Services", "Pricing", "About Us", "Contact"].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-text-main/60 font-bold hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-black mb-6">Our Services</h4>
            <ul className="space-y-4">
              {["Airtime Purchase", "Data Subscription", "Electricity Bills", "Cable TV Payment", "Wallet Funding"].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-text-main/60 font-bold hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-black mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-text-main/60 font-bold">
                <Mail className="w-5 h-5 text-primary" />
                support@datahubafrica.com
              </li>
              <li className="flex items-center gap-3 text-text-main/60 font-bold">
                <Phone className="w-5 h-5 text-primary" />
                +234 800 DATAHUB
              </li>
              <li className="flex items-start gap-3 text-text-main/60 font-bold">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                123 Fintech Plaza, Victoria Island, Lagos, Nigeria.
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-primary/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm font-bold text-text-main/40">
            © 2026 DataHub Africa. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <Link to="#" className="text-sm font-bold text-text-main/40 hover:text-primary">Privacy Policy</Link>
            <Link to="#" className="text-sm font-bold text-text-main/40 hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
