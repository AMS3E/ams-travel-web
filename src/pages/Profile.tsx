import React from "react";
import {
  User,
  Settings,
  Download,
  HelpCircle,
  LogOut,
  ChevronRight,
  Shield,
  CreditCard,
  Bell,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Profile() {
  return (
    <div className="pb-24 bg-khmer-cream min-h-screen">
      {/* Profile Header */}
      <div className="khmer-gradient px-8 pt-20 pb-28 text-white rounded-b-[60px] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-khmer-gold/10 rounded-full -ml-32 -mt-32 blur-[100px]"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-jungle-green/10 rounded-full -mr-20 -mb-20 blur-[80px]"></div>
        
        <div className="flex justify-between items-start mb-10 relative z-10">
          <h1 className="text-4xl font-serif font-bold leading-none">
            My <span className="text-khmer-gold italic">Profile</span>
          </h1>
          <button className="p-3 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10 text-white hover:bg-white/20 transition-all">
            <Settings className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-6 relative z-10">
          <div className="w-24 h-24 bg-white/10 rounded-[32px] flex items-center justify-center backdrop-blur-2xl border border-white/20 shadow-2xl relative group">
            <div className="absolute inset-0 bg-khmer-gold/20 rounded-[32px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <User className="w-12 h-12 relative z-10" />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-khmer-gold rounded-full border-4 border-white flex items-center justify-center">
              <Shield className="w-3 h-3 text-white" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-serif font-bold">Sokha <span className="text-khmer-gold">Travels</span></h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="bg-white/10 backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-white/10">
                Heritage Explorer
              </span>
              <span className="text-khmer-gold text-[10px] font-bold uppercase tracking-widest">
                Lv. 12
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="px-8 -mt-12 relative z-20 grid grid-cols-3 gap-4 mb-10">
        {[
          { label: "Trips", value: "12" },
          { label: "Reviews", value: "48" },
          { label: "Points", value: "2.4k" },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-[24px] p-4 text-center shadow-xl border border-gray-50">
            <p className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-xl font-serif font-bold text-khmer-stone">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Menu Sections */}
      <div className="px-8 space-y-10">
        <section>
          <h3 className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-[0.3em] mb-6 ml-2">
            Travel Management
          </h3>
          <div className="bg-white rounded-[40px] shadow-2xl border border-gray-50 overflow-hidden">
            <MenuButton icon={<Download />} title="Offline Guides" subtitle="Manage your downloads" />
            <MenuButton icon={<CreditCard />} title="Payments" subtitle="Cards & transactions" />
            <MenuButton icon={<Bell />} title="Notifications" subtitle="Alerts & updates" />
          </div>
        </section>

        <section>
          <h3 className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-[0.3em] mb-6 ml-2">
            Support & Legal
          </h3>
          <div className="bg-white rounded-[40px] shadow-2xl border border-gray-50 overflow-hidden">
            <MenuButton icon={<HelpCircle />} title="Help Center" subtitle="FAQs & support" />
            <MenuButton icon={<Shield />} title="Privacy" subtitle="Data & security" />
            <MenuButton icon={<LogOut />} title="Sign Out" subtitle="End current session" color="text-red-500" />
          </div>
        </section>

        <p className="text-center text-[10px] font-bold text-khmer-stone/20 mt-10 uppercase tracking-[0.4em] pb-10">
          AMS Travel • Version 2.4.0
        </p>
      </div>
    </div>
  );
}

function MenuButton({ icon, title, subtitle, color = "text-jungle-green" }: any) {
  return (
    <button className="w-full flex items-center justify-between p-6 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-all text-left group">
      <div className="flex items-center gap-5">
        <div className={`w-12 h-12 bg-khmer-cream ${color} rounded-[20px] flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner`}>
          {React.cloneElement(icon, { className: "w-5 h-5" })}
        </div>
        <div>
          <p className="text-sm font-bold text-khmer-stone uppercase tracking-widest mb-1 group-hover:text-khmer-gold transition-colors">
            {title}
          </p>
          <p className="text-[10px] text-khmer-stone/40 font-bold uppercase tracking-widest">
            {subtitle}
          </p>
        </div>
      </div>
      <ChevronRight className="w-5 h-5 text-khmer-stone/20 group-hover:text-khmer-gold transition-all group-hover:translate-x-1" />
    </button>
  );
}
