/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Phone, MessageCircle, Wifi, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { ReactNode } from "react";

const packages = [
  { speed: "18 Mbps", price: "৫২৫", period: "মাস" },
  { speed: "25 Mbps", price: "৬০০", period: "মাস" },
  { speed: "35 Mbps", price: "৭০০", period: "মাস" },
];

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header / Hero Section */}
      <header className="bg-[#0d1b2a] text-white py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent scale-150"></div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <div className="inline-flex items-center justify-center p-3 bg-blue-500/20 rounded-full mb-6 border border-blue-500/30">
            <Wifi className="w-8 h-8 text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
            হালিম এন্ড হাবিব ইন্টারনেট নেটওয়ার্ক
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 font-medium">
            দ্রুত, নির্ভরযোগ্য ও সাশ্রয়ী ইন্টারনেট সেবা
          </p>
        </motion.div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-12 max-w-6xl">
        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <FeatureCard 
            icon={<Clock className="w-6 h-6 text-emerald-500" />}
            title="২৪/৭ সাপোর্ট"
            description="আমরা সব সময় আপনার সেবায় নিয়োজিত।"
          />
          <FeatureCard 
            icon={<ShieldCheck className="w-6 h-6 text-blue-500" />}
            title="নিরাপদ নেটওয়ার্ক"
            description="আপনার ডেটা আমাদের কাছে নিরাপদ।"
          />
          <FeatureCard 
            icon={<CheckCircle2 className="w-6 h-6 text-orange-500" />}
            title="বাফার ফ্রি স্ট্রিমিং"
            description="উচ্চ গতির ইন্টারনেটে উপভোগ করুন নিরবচ্ছিন্ন বিনোদন।"
          />
        </div>

        {/* Packages Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">আমাদের প্যাকেজ সমূহ</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-50 transition-colors">
                  <Wifi className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">{pkg.speed}</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-bold text-blue-600">{pkg.price}</span>
                  <span className="text-slate-500 font-medium">টাকা / {pkg.period}</span>
                </div>
                <ul className="text-slate-600 space-y-3 mb-8 text-left w-full">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>আনলিমিটেড ডেটা</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>অপটিক্যাল ফাইবার সংযোগ</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>লো ল্যাটেন্সি গেমিং</span>
                  </li>
                </ul>
                <a 
                  href="tel:09617586206"
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-semibold hover:bg-blue-600 transition-colors mt-auto"
                >
                  প্যাকেজটি নিন
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-white rounded-[2rem] p-8 md:p-12 shadow-2xl border border-slate-100 max-w-4xl mx-auto overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 blur-3xl opacity-50"></div>
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">যোগাযোগ করুন</h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                আমাদের সেবা সম্পর্কে বিস্তারিত জানতে অথবা নতুন সংযোগ নিতে নিচের মাধ্যমগুলোতে যোগাযোগ করুন। আমরা ২৪ ঘণ্টা আপনার সেবায় নিয়োজিত।
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">WhatsApp</p>
                    <p className="text-lg font-bold">01595586206</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">24/7 Call Support</p>
                    <p className="text-lg font-bold">09617586206</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <a 
                href="https://wa.me/8801595586206" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center gap-3 py-5 bg-[#25D366] text-white rounded-2xl font-bold text-lg hover:opacity-90 transition-all shadow-lg shadow-emerald-200"
              >
                <MessageCircle className="w-6 h-6" />
                WhatsApp করুন
              </a>
              
              <a 
                href="tel:09617586206"
                className="flex items-center justify-center gap-3 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                <Phone className="w-6 h-6" />
                এখনই কল করুন
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 px-4 mt-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-white text-xl font-bold mb-2">হালিম এন্ড হাবিব ইন্টারনেট</h2>
            <p className="text-sm">আপনার বিশ্বস্ত ইন্টারনেট পার্টনার</p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-sm mb-2">© {new Date().getFullYear()} হালিম এন্ড হাবিব ইন্টারনেট নেটওয়ার্ক</p>
            <p className="text-xs opacity-50 uppercase tracking-widest">All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-lg font-bold text-slate-800 mb-2">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
