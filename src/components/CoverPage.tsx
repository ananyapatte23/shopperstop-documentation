import React from 'react';
import { MANUAL_META } from '../data/manualData';
import { ShieldCheck, Cpu, Store, FileText, CheckCircle2 } from 'lucide-react';

export const CoverPage: React.FC = () => {
  return (
    <div id="cover-page-section" className="bg-white border border-slate-200 rounded-2xl p-8 md:p-12 shadow-sm mb-12 print:border-none print:shadow-none print:p-0 print:mb-0 print:break-after-page">
      {/* Top Brand Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-6 mb-8">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-[#C41E3A] rounded-xl flex items-center justify-center font-black text-white text-3xl shadow-lg border border-red-600 shrink-0">
            A
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">AXIONIK</h1>
            <p className="text-xs uppercase font-bold tracking-widest text-slate-500">
              Captive Portal Retail Systems
            </p>
          </div>
        </div>

        <div className="text-right">
          <span className="inline-block bg-slate-900 text-white font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-md mb-1">
            Shoppers Stop Exclusive
          </span>
          <p className="text-xs font-semibold text-slate-500">Doc ID: {MANUAL_META.documentCode}</p>
        </div>
      </div>

      {/* Main Cover Title Area */}
      <div className="my-12 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-red-50 text-[#C41E3A] border border-red-200 font-bold text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-6">
          <ShieldCheck className="w-4 h-4" />
          <span>Official Distribution Document • Confidential</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-4">
          AXIONIK Store Installation Guide
        </h1>

        <p className="text-xl md:text-2xl font-semibold text-[#C41E3A] mb-8">
          {MANUAL_META.subtitle}
        </p>

        <p className="text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Comprehensive technical deployment handbook, hardware configuration specifications, captive portal network architectures, and 15-minute staff training curriculum for Shoppers Stop retail stores nationwide.
        </p>
      </div>

      {/* System Highlights Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-10 bg-slate-50 p-6 rounded-xl border border-slate-200">
        <div className="flex items-start space-x-3">
          <div className="p-2.5 bg-red-100 text-[#C41E3A] rounded-lg shrink-0">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">ESP32 DevKit Core</h3>
            <p className="text-xs text-slate-600 mt-0.5">Micro-controller based offline DNS interceptor & captive portal server.</p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <div className="p-2.5 bg-slate-200 text-slate-800 rounded-lg shrink-0">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Shoppers Stop Trial</h3>
            <p className="text-xs text-slate-600 mt-0.5">Fashion retail lounge ordering, fitting room requests & cashier POS integration.</p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-lg shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Zero App Installation</h3>
            <p className="text-xs text-slate-600 mt-0.5">Instant browser splash window on customer mobile upon Wi-Fi join.</p>
          </div>
        </div>
      </div>

      {/* Metadata Table */}
      <div className="border-t border-slate-200 pt-8 mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs text-slate-600">
        <div>
          <span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px]">Document Version</span>
          <span className="font-bold text-slate-900 text-sm">{MANUAL_META.version}.0 Production</span>
        </div>
        <div>
          <span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px]">Release Date</span>
          <span className="font-bold text-slate-900 text-sm">{MANUAL_META.date}</span>
        </div>
        <div>
          <span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px]">Target Account</span>
          <span className="font-bold text-slate-900 text-sm">{MANUAL_META.client}</span>
        </div>
        <div>
          <span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px]">Technical Lead</span>
          <span className="font-bold text-slate-900 text-sm">{MANUAL_META.vendor}</span>
        </div>
      </div>

      {/* Footer Support Info */}
      <div className="mt-8 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between text-[11px] text-slate-500">
        <p>24/7 Store Support Hotline: <strong className="text-slate-800">{MANUAL_META.supportHotline}</strong></p>
        <p>WhatsApp Technical Escalations: <strong className="text-slate-800">{MANUAL_META.emergencyWhatsapp}</strong></p>
      </div>
    </div>
  );
};
