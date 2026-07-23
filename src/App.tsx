/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { CoverPage } from './components/CoverPage';
import { PartAManual } from './components/PartAManual';
import { PartBTrainingScript } from './components/PartBTrainingScript';
import { PartCQuickRefCards } from './components/PartCQuickRefCards';
import { InteractiveSimulator } from './components/InteractiveSimulator';
import { ChecklistTracker } from './components/ChecklistTracker';
import { MANUAL_META } from './data/manualData';
import { Printer, ArrowUp, ShieldCheck, FileText } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('full');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handlePrint = (target: string = 'all') => {
    if (target === 'part-a') setActiveTab('part-a');
    else if (target === 'part-b') setActiveTab('part-b');
    else if (target === 'part-c') setActiveTab('part-c');
    else setActiveTab('full');

    setTimeout(() => {
      window.print();
    }, 250);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans antialiased selection:bg-red-500 selection:text-white">
      {/* Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onPrint={handlePrint}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 print:py-0 print:px-0 print:max-w-none">
        
        {/* Search Bar Feedback Notice if Searching */}
        {searchQuery && (
          <div className="mb-6 bg-amber-50 border border-amber-300 p-4 rounded-xl text-xs text-amber-900 flex items-center justify-between print:hidden">
            <div>
              <strong>Filtering Manual for query:</strong> "{searchQuery}"
            </div>
            <button
              onClick={() => setSearchQuery('')}
              className="text-amber-800 font-bold hover:underline"
            >
              Clear Search Filter
            </button>
          </div>
        )}

        {/* Tab Views */}

        {/* 1. FULL MANUAL VIEW */}
        {activeTab === 'full' && (
          <div className="space-y-12">
            <CoverPage />
            <PartAManual onNavigateToSimulator={() => setActiveTab('simulator')} />
            <div className="border-t-2 border-dashed border-slate-300 pt-12 print:break-before-page">
              <PartBTrainingScript onNavigateToSimulator={() => setActiveTab('simulator')} />
            </div>
            <div className="border-t-2 border-dashed border-slate-300 pt-12 print:break-before-page">
              <PartCQuickRefCards />
            </div>
          </div>
        )}

        {/* 2. PART A VIEW */}
        {activeTab === 'part-a' && (
          <div className="space-y-8">
            <CoverPage />
            <PartAManual onNavigateToSimulator={() => setActiveTab('simulator')} />
          </div>
        )}

        {/* 3. PART B VIEW */}
        {activeTab === 'part-b' && (
          <PartBTrainingScript onNavigateToSimulator={() => setActiveTab('simulator')} />
        )}

        {/* 4. PART C VIEW */}
        {activeTab === 'part-c' && (
          <PartCQuickRefCards />
        )}

        {/* 5. INTERACTIVE DASHBOARD SIMULATOR */}
        {activeTab === 'simulator' && (
          <InteractiveSimulator />
        )}

        {/* 6. ONBOARDING CHECKLIST */}
        {activeTab === 'checklist' && (
          <ChecklistTracker />
        )}

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-8 mt-16 print:hidden text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-7 h-7 bg-[#C41E3A] text-white font-black rounded flex items-center justify-center text-xs">
              A
            </div>
            <div>
              <p className="font-bold text-white">AXIONIK Store Installation Manual & Training Kit</p>
              <p className="text-[11px] text-slate-500">{MANUAL_META.subtitle} • Doc Code: {MANUAL_META.documentCode}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-[11px]">
            <span>Hotline: <strong className="text-white">{MANUAL_META.supportHotline}</strong></span>
            <span>•</span>
            <span>Confidential & Proprietary to Shoppers Stop Ltd.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
