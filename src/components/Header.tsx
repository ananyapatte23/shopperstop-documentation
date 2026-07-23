import React, { useState } from 'react';
import { Printer, Search, BookOpen, Wrench, GraduationCap, CreditCard, LayoutDashboard, CheckSquare, Sparkles, ChevronDown, Download, FileText, FileCode, CheckCircle2 } from 'lucide-react';
import { downloadPDFManual, downloadHTMLManual, downloadTextManual, downloadJSONData } from '../utils/downloadHelper';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onPrint: (target?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  onPrint
}) => {
  const [showPrintMenu, setShowPrintMenu] = useState(false);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  const tabs = [
    { id: 'full', label: 'Full Guide', icon: BookOpen },
    { id: 'part-a', label: 'Part A: Installation', icon: Wrench },
    { id: 'part-b', label: 'Part B: Training Script', icon: GraduationCap },
    { id: 'part-c', label: 'Part C: Quick Cards', icon: CreditCard },
    { id: 'simulator', label: 'Dashboard Simulator', icon: LayoutDashboard, badge: 'Interactive' },
    { id: 'checklist', label: 'Onboarding Checklist', icon: CheckSquare }
  ];

  const triggerToast = (msg: string) => {
    setDownloadToast(msg);
    setTimeout(() => {
      setDownloadToast(null);
    }, 4500);
  };

  const handleDownloadPartPDF = (target: string, label: string) => {
    setShowPrintMenu(false);
    
    // Switch active tab so screen displays ONLY that part before capturing PDF
    if (target === 'all' || target === 'full') setActiveTab('full');
    else if (target === 'part-a') setActiveTab('part-a');
    else if (target === 'part-b') setActiveTab('part-b');
    else if (target === 'part-c') setActiveTab('part-c');

    triggerToast(`Generating PDF for ${label}... Please wait...`);

    // Give React time to render ONLY the requested section
    setTimeout(async () => {
      await downloadPDFManual(target, triggerToast);
    }, 250);
  };

  return (
    <header className="sticky top-0 z-40 bg-white text-slate-800 border-b border-slate-200 shadow-sm print:hidden">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand & Title */}
        <div className="flex items-center space-x-3">
          {/* AXIONIK Red Square Logo */}
          <div className="w-10 h-10 bg-[#C41E3A] rounded-sm flex items-center justify-center font-bold text-white text-2xl shadow-sm shrink-0">
            A
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-bold tracking-tight text-[#C41E3A]">
                AXIONIK <span className="text-slate-300 font-normal mx-1">|</span> <span className="text-slate-700">SHOPPERS STOP Edition</span>
              </h1>
            </div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold hidden sm:block">
              Store Installation & Staff Training Kit v1.0
            </p>
          </div>
        </div>

        {/* Status Badges & Actions */}
        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <div className="hidden lg:flex items-center space-x-2">
            <span className="px-2.5 py-0.5 bg-green-100 text-green-700 rounded-full text-[10px] font-bold uppercase tracking-wider border border-green-200">
              Print Ready
            </span>
            <span className="px-2.5 py-0.5 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold tracking-wider border border-slate-200 uppercase">
              Internal Use Only
            </span>
          </div>

          {/* Search Input */}
          <div className="relative flex-1 sm:w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search manual, steps, codes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 text-xs text-slate-800 placeholder-slate-400 pl-8 pr-3 py-1.5 rounded-md border border-slate-200 focus:outline-none focus:border-[#C41E3A] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            )}
          </div>

          {/* Quick Direct Download Button */}
          <button
            onClick={() => handleDownloadPartPDF(activeTab, activeTab === 'full' ? 'Complete Manual' : activeTab.toUpperCase())}
            className="bg-slate-900 hover:bg-slate-800 text-white px-3 py-1.5 rounded-md text-xs font-semibold shadow-sm flex items-center space-x-1.5 transition-all active:scale-95 cursor-pointer shrink-0"
            title="Download PDF Manual directly to your computer"
          >
            <Download className="w-3.5 h-3.5 text-red-400" />
            <span className="hidden sm:inline">Download PDF</span>
          </button>

          {/* Print & Export Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowPrintMenu(!showPrintMenu)}
              className="bg-[#C41E3A] hover:bg-[#a0182f] text-white px-3 py-1.5 rounded-md text-xs font-semibold shadow-sm flex items-center space-x-1.5 transition-all active:scale-95 cursor-pointer shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Print / Export</span>
              <ChevronDown className="w-3 h-3 ml-0.5" />
            </button>

            {showPrintMenu && (
              <div
                className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-slate-200 py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                onMouseLeave={() => setShowPrintMenu(false)}
              >
                {/* DIRECT FILE DOWNLOAD SECTION */}
                <div className="px-3 py-1 border-b border-slate-100 mb-1 bg-slate-50/80 flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center">
                    <Download className="w-3 h-3 mr-1 text-[#C41E3A]" /> Direct Download
                  </p>
                  <span className="text-[9px] bg-red-100 text-[#C41E3A] px-1.5 py-0.5 rounded font-semibold">Desktop</span>
                </div>

                <button
                  onClick={() => {
                    setShowPrintMenu(false);
                    downloadHTMLManual(activeTab);
                    triggerToast('Manual HTML Document downloaded to Desktop/Downloads!');
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs text-slate-800 hover:bg-red-50 hover:text-[#C41E3A] flex items-center justify-between font-medium"
                >
                  <span className="flex items-center">
                    <FileCode className="w-3.5 h-3.5 mr-1.5 text-slate-400" /> Standalone HTML Manual
                  </span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-mono font-bold">.HTML</span>
                </button>

                <button
                  onClick={() => {
                    setShowPrintMenu(false);
                    downloadTextManual();
                    triggerToast('Offline Text Manual downloaded to Desktop/Downloads!');
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs text-slate-800 hover:bg-red-50 hover:text-[#C41E3A] flex items-center justify-between font-medium"
                >
                  <span className="flex items-center">
                    <FileText className="w-3.5 h-3.5 mr-1.5 text-slate-400" /> Offline Text Manual
                  </span>
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono font-bold">.TXT</span>
                </button>

                <button
                  onClick={() => {
                    setShowPrintMenu(false);
                    downloadJSONData();
                    triggerToast('Raw Manual Data JSON downloaded to Desktop/Downloads!');
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs text-slate-800 hover:bg-red-50 hover:text-[#C41E3A] flex items-center justify-between font-medium border-b border-slate-100 pb-2"
                >
                  <span className="flex items-center">
                    <FileCode className="w-3.5 h-3.5 mr-1.5 text-slate-400" /> Raw Structured Data
                  </span>
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono font-bold">.JSON</span>
                </button>

                {/* BROWSER PRINT / SAVE TO PDF SECTION */}
                <div className="px-3 py-1 border-b border-slate-100 my-1 bg-red-50/80">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#C41E3A] flex items-center">
                    <Printer className="w-3 h-3 mr-1 text-[#C41E3A]" /> Download Section as PDF
                  </p>
                </div>

                <button
                  onClick={() => handleDownloadPartPDF('all', 'Complete Manual (All Parts)')}
                  className="w-full text-left px-3 py-1.5 text-xs text-slate-800 hover:bg-red-50 hover:text-[#C41E3A] flex items-center justify-between font-semibold"
                >
                  <span className="flex items-center">
                    <Download className="w-3.5 h-3.5 mr-1.5 text-red-600 shrink-0" />
                    <span>Complete Manual (All Parts)</span>
                  </span>
                  <span className="text-[10px] bg-red-600 text-white px-1.5 py-0.5 rounded font-mono font-bold">PDF</span>
                </button>

                <button
                  onClick={() => handleDownloadPartPDF('part-a', 'Part A: Installation Guide')}
                  className="w-full text-left px-3 py-1.5 text-xs text-slate-800 hover:bg-red-50 hover:text-[#C41E3A] flex items-center justify-between font-semibold"
                >
                  <span className="flex items-center">
                    <Download className="w-3.5 h-3.5 mr-1.5 text-red-600 shrink-0" />
                    <span>Part A: Installation Guide</span>
                  </span>
                  <span className="text-[10px] bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded font-mono font-bold">PDF</span>
                </button>

                <button
                  onClick={() => handleDownloadPartPDF('part-b', 'Part B: Staff Training Script')}
                  className="w-full text-left px-3 py-1.5 text-xs text-slate-800 hover:bg-red-50 hover:text-[#C41E3A] flex items-center justify-between font-semibold"
                >
                  <span className="flex items-center">
                    <Download className="w-3.5 h-3.5 mr-1.5 text-red-600 shrink-0" />
                    <span>Part B: Staff Training Script</span>
                  </span>
                  <span className="text-[10px] bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded font-mono font-bold">PDF</span>
                </button>

                <button
                  onClick={() => handleDownloadPartPDF('part-c', 'Part C: Quick Ref Cards (A6)')}
                  className="w-full text-left px-3 py-1.5 text-xs text-slate-800 hover:bg-red-50 hover:text-[#C41E3A] flex items-center justify-between font-semibold"
                >
                  <span className="flex items-center">
                    <Download className="w-3.5 h-3.5 mr-1.5 text-red-600 shrink-0" />
                    <span>Part C: Quick Ref Cards (A6)</span>
                  </span>
                  <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-mono font-bold">PDF</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Toast Notification Banner */}
      {downloadToast && (
        <div className="bg-emerald-600 text-white text-xs font-semibold px-4 py-2.5 text-center flex items-center justify-center space-x-2 shadow-md animate-in slide-in-from-top-1">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{downloadToast}</span>
        </div>
      )}

      {/* Navigation Tabs Bar */}
      <div className="bg-slate-50 border-t border-slate-200 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-1 py-1 min-w-max">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-[#C41E3A] border border-slate-200 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="ml-1 bg-amber-100 text-amber-800 text-[9px] uppercase font-bold px-1.5 py-0.2 rounded border border-amber-200 flex items-center">
                    <Sparkles className="w-2.5 h-2.5 mr-0.5 text-amber-600" />
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
