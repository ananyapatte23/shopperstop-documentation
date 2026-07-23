import React from 'react';
import { TABLE_STATUSES, TROUBLESHOOTING_LIST, MANUAL_META } from '../data/manualData';
import { CreditCard, PhoneCall, ArrowRight, ShieldCheck, Zap, AlertCircle, Download } from 'lucide-react';
import { downloadPDFManual } from '../utils/downloadHelper';

export const PartCQuickRefCards: React.FC = () => {
  return (
    <div id="part-c-section" className="space-y-8">
      {/* Cards Header */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Part C: Pocket Quick Reference Cards</h2>
          <p className="text-xs text-slate-400 mt-1">
            Print-friendly A6 sized pocket reference cards for Cashier POS, Kitchen Display, and Floor Associate lanyards.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => downloadPDFManual('part-c')}
            className="bg-[#C41E3A] hover:bg-[#a0182f] text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow flex items-center space-x-1.5 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Cards PDF</span>
          </button>
          <div className="bg-red-500/20 text-red-300 border border-red-500/30 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center space-x-1.5">
            <CreditCard className="w-4 h-4" />
            <span>A6 Pocket Size Standard</span>
          </div>
        </div>
      </div>

      {/* Grid of 3 Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 print:grid-cols-1 print:gap-8">

        {/* CARD 1: TABLE COLOR GUIDE */}
        <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 shadow-lg flex flex-col justify-between print:break-inside-avoid print:p-4 print:border-black">
          <div>
            {/* Header */}
            <div className="bg-[#C41E3A] text-white p-3 rounded-xl mb-4 flex items-center justify-between shadow-sm">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-wider block opacity-80">CARD 1 • POS LANYARD</span>
                <h3 className="text-sm font-black tracking-tight">TABLE COLOR GUIDE</h3>
              </div>
              <div className="w-7 h-7 bg-white text-[#C41E3A] font-black rounded-lg flex items-center justify-center text-xs">
                A
              </div>
            </div>

            {/* 7 Colors List */}
            <div className="space-y-2 mb-4 text-xs">
              {TABLE_STATUSES.map((st) => (
                <div key={st.code} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="flex items-center space-x-2.5">
                    <span className={`w-3.5 h-3.5 rounded-full ${st.colorClass} shrink-0 border border-black/10`}></span>
                    <div>
                      <span className="font-bold text-slate-900 text-xs">{st.name}</span>
                      <span className="text-[10px] text-slate-500 block leading-tight">{st.description}</span>
                    </div>
                  </div>
                  <span className={`text-[8px] font-bold uppercase px-1.5 py-0.5 rounded border shrink-0 ${st.badgeBg}`}>
                    {st.code}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Tip */}
          <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl text-[10px] font-bold text-amber-900 text-center">
            💡 New customer seated? Tap "Assign Table" → Turns Yellow
          </div>
        </div>

        {/* CARD 2: ORDER LIFECYCLE */}
        <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 shadow-lg flex flex-col justify-between print:break-inside-avoid print:p-4 print:border-black">
          <div>
            {/* Header */}
            <div className="bg-slate-900 text-white p-3 rounded-xl mb-4 flex items-center justify-between shadow-sm">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-wider block text-slate-400">CARD 2 • 30-SEC CHEAT SHEET</span>
                <h3 className="text-sm font-black tracking-tight">ORDER LIFECYCLE FLOW</h3>
              </div>
              <div className="w-7 h-7 bg-[#C41E3A] text-white font-black rounded-lg flex items-center justify-center text-xs">
                A
              </div>
            </div>

            {/* Order Flow Steps */}
            <div className="space-y-2 text-xs mb-4">
              <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-xl flex items-center justify-between">
                <div>
                  <span className="font-bold text-rose-800 text-xs block">1. Alert Received</span>
                  <span className="text-[10px] text-slate-600">Table flashes RED with chime</span>
                </div>
                <ArrowRight className="w-4 h-4 text-rose-500 shrink-0" />
              </div>

              <div className="p-2.5 bg-indigo-50 border border-indigo-200 rounded-xl flex items-center justify-between">
                <div>
                  <span className="font-bold text-indigo-800 text-xs block">2. Prepare Items</span>
                  <span className="text-[10px] text-slate-600">Tap "Start Preparing" → INDIGO</span>
                </div>
                <ArrowRight className="w-4 h-4 text-indigo-500 shrink-0" />
              </div>

              <div className="p-2.5 bg-purple-50 border border-purple-200 rounded-xl flex items-center justify-between">
                <div>
                  <span className="font-bold text-purple-800 text-xs block">3. Mark Ready</span>
                  <span className="text-[10px] text-slate-600">Tray ready on counter → PURPLE</span>
                </div>
                <ArrowRight className="w-4 h-4 text-purple-500 shrink-0" />
              </div>

              <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between">
                <div>
                  <span className="font-bold text-amber-800 text-xs block">4. Serve & Bill</span>
                  <span className="text-[10px] text-slate-600">Deliver to table → ORANGE</span>
                </div>
                <ArrowRight className="w-4 h-4 text-amber-500 shrink-0" />
              </div>

              <div className="p-2.5 bg-slate-100 border border-slate-300 rounded-xl flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-800 text-xs block">5. Collect Tender & Clear</span>
                  <span className="text-[10px] text-slate-600">Cash/Card/UPI → Paid → Reset GREEN</span>
                </div>
                <Zap className="w-4 h-4 text-emerald-600 shrink-0" />
              </div>
            </div>
          </div>

          <div className="bg-slate-900 text-white p-2.5 rounded-xl text-[10px] font-bold text-center">
            ⏱ Target Acceptance Speed: Under 30 Seconds
          </div>
        </div>

        {/* CARD 3: EMERGENCY FIXES */}
        <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 shadow-lg flex flex-col justify-between print:break-inside-avoid print:p-4 print:border-black">
          <div>
            {/* Header */}
            <div className="bg-amber-500 text-slate-950 p-3 rounded-xl mb-4 flex items-center justify-between shadow-sm">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-wider block text-slate-900">CARD 3 • CASHIER COUNTER</span>
                <h3 className="text-sm font-black tracking-tight">EMERGENCY FIX MATRIX</h3>
              </div>
              <AlertCircle className="w-5 h-5 text-slate-950" />
            </div>

            {/* Quick Fixes List */}
            <div className="space-y-2 text-[11px] mb-4">
              <div className="p-2 bg-slate-50 border border-slate-200 rounded-lg">
                <span className="font-bold text-slate-900 block">1. Portal Won't Open:</span>
                <p className="text-slate-600 text-[10px]">Open Safari/Chrome, type <code>192.168.4.1</code> or <code>google.com</code>.</p>
              </div>

              <div className="p-2 bg-slate-50 border border-slate-200 rounded-lg">
                <span className="font-bold text-slate-900 block">2. 'No Internet' Warning:</span>
                <p className="text-slate-600 text-[10px]">Normal captive behavior! Tap 'Keep Connected' or 'Use As Is'.</p>
              </div>

              <div className="p-2 bg-slate-50 border border-slate-200 rounded-lg">
                <span className="font-bold text-slate-900 block">3. Tablet Screen Frozen:</span>
                <p className="text-slate-600 text-[10px]">Pull down from top of screen or press F5 to reload browser.</p>
              </div>

              <div className="p-2 bg-slate-50 border border-slate-200 rounded-lg">
                <span className="font-bold text-slate-900 block">4. Order Form Spinning:</span>
                <p className="text-slate-600 text-[10px]">Verify store WiFi internet connection on Cashier POS.</p>
              </div>
            </div>
          </div>

          {/* Emergency Support Callout Box */}
          <div className="bg-[#C41E3A] text-white p-3 rounded-xl text-center shadow-md">
            <span className="text-[9px] font-bold uppercase tracking-wider block text-red-200">24/7 AXIONIK SUPPORT HOTLINE</span>
            <span className="font-black text-sm block mt-0.5">{MANUAL_META.supportHotline}</span>
            <span className="text-[10px] text-red-100 block">WhatsApp: {MANUAL_META.emergencyWhatsapp}</span>
          </div>
        </div>

      </div>
    </div>
  );
};
