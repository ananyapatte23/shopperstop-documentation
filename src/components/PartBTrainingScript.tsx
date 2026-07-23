import React, { useState } from 'react';
import { STAFF_TRAINING_STEPS, MANUAL_META } from '../data/manualData';
import { Clock, Play, CheckCircle2, MessageSquare, Lightbulb, PhoneCall, ArrowRight, Volume2, ShieldAlert, Sparkles } from 'lucide-react';

interface PartBTrainingScriptProps {
  onNavigateToSimulator?: () => void;
}

export const PartBTrainingScript: React.FC<PartBTrainingScriptProps> = ({ onNavigateToSimulator }) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const toggleStepComplete = (index: number) => {
    if (completedSteps.includes(index)) {
      setCompletedSteps(completedSteps.filter(i => i !== index));
    } else {
      setCompletedSteps([...completedSteps, index]);
    }
  };

  const currentStep = STAFF_TRAINING_STEPS[activeStepIndex];

  return (
    <div id="part-b-section" className="space-y-8">
      {/* Title Header */}
      <div className="bg-[#C41E3A] text-white rounded-2xl p-6 md:p-8 shadow-lg flex flex-wrap items-center justify-between gap-6 print:break-after-page">
        <div>
          <div className="inline-flex items-center space-x-2 bg-white/20 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
            <Clock className="w-3.5 h-3.5" />
            <span>15-Minute Complete Staff Curriculum</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight">
            AXIONIK Staff Training Script & Walkthrough
          </h2>
          <p className="text-xs md:text-sm text-red-100 mt-2 max-w-2xl leading-relaxed">
            Standard operating script for Store Managers and Shift Supervisors conducting the mandatory 15-minute onboarding walkthrough for retail floor associates and cashier staff.
          </p>
        </div>

        {onNavigateToSimulator && (
          <button
            onClick={onNavigateToSimulator}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-xl flex items-center space-x-2 transition-all active:scale-95 cursor-pointer shrink-0"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Launch Practice Dashboard Simulator</span>
          </button>
        )}
      </div>

      {/* Progress Timeline Tracker */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3 text-xs font-bold text-slate-700">
          <span>Walkthrough Progress: {completedSteps.length} / {STAFF_TRAINING_STEPS.length} Modules Completed</span>
          <span className="text-[#C41E3A]">{Math.round((completedSteps.length / STAFF_TRAINING_STEPS.length) * 100)}% Ready</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden mb-4">
          <div
            className="bg-[#C41E3A] h-2.5 transition-all duration-300 rounded-full"
            style={{ width: `${(completedSteps.length / STAFF_TRAINING_STEPS.length) * 100}%` }}
          ></div>
        </div>

        {/* Timeline Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {STAFF_TRAINING_STEPS.map((st, idx) => {
            const isCompleted = completedSteps.includes(idx);
            const isActive = activeStepIndex === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#C41E3A] bg-red-50/60 shadow-sm'
                    : isCompleted
                    ? 'border-emerald-200 bg-emerald-50/50'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 mb-1">
                  <span>{st.timeframe}</span>
                  {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                </div>
                <div className={`text-xs font-bold truncate ${isActive ? 'text-[#C41E3A]' : 'text-slate-900'}`}>
                  {st.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full 15-Minute Staff Training Curriculum Modules */}
      <div className="space-y-6">
        {STAFF_TRAINING_STEPS.map((step, idx) => {
          const isCompleted = completedSteps.includes(idx);
          const isActive = activeStepIndex === idx;

          return (
            <div
              key={idx}
              className={`bg-white border rounded-2xl p-6 md:p-8 shadow-sm space-y-5 transition-all print:break-inside-avoid ${
                isActive ? 'border-[#C41E3A] ring-2 ring-red-500/10' : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between border-b border-slate-200 pb-4 gap-3">
                <div className="flex items-center space-x-3">
                  <span className="bg-[#C41E3A] text-white font-black text-sm px-3 py-1 rounded-lg">
                    {step.timeframe}
                  </span>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-slate-900">{step.title}</h3>
                    <p className="text-xs text-slate-500">Target Duration: {step.duration}</p>
                  </div>
                </div>

                <button
                  onClick={() => toggleStepComplete(idx)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer print:hidden ${
                    isCompleted
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isCompleted ? 'Completed' : 'Mark Completed'}</span>
                </button>
              </div>

              {/* Objective Box */}
              <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-xs text-slate-700">
                <strong className="text-slate-900 block font-bold mb-0.5">Learning Objective:</strong>
                {step.objective}
              </div>

              {/* Spoken Script Callout Box */}
              <div className="bg-red-50/80 border border-red-200 rounded-xl p-4 relative">
                <div className="flex items-center space-x-2 text-[#C41E3A] font-bold text-xs uppercase tracking-wider mb-2">
                  <Volume2 className="w-4 h-4" />
                  <span>Trainer Spoken Script (Say Out Loud to Staff):</span>
                </div>
                <p className="text-xs md:text-sm text-slate-800 font-serif italic leading-relaxed pl-2 border-l-2 border-[#C41E3A]">
                  "{step.script}"
                </p>
              </div>

              {/* Demonstration Actions */}
              <div>
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2.5 flex items-center space-x-1.5">
                  <Play className="w-3.5 h-3.5 text-[#C41E3A]" />
                  <span>Demonstration Action Checklist:</span>
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {step.actionItems.map((act, i) => (
                    <li key={i} className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 font-medium flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C41E3A] shrink-0 mt-1.5"></span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Trainer Tip */}
              <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl text-xs text-amber-900 flex items-start space-x-2.5">
                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold mb-0.5">Trainer Pro Tip:</strong>
                  {step.trainerTips}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Emergency Sticky Note Callout Box */}
      <div className="bg-amber-100/90 border-2 border-dashed border-amber-400 p-6 rounded-2xl text-slate-900 text-xs shadow-md">
        <div className="flex items-center space-x-3 mb-2 text-amber-900 font-bold text-sm">
          <PhoneCall className="w-5 h-5 text-amber-700" />
          <span>EMERGENCY STICKY NOTE (Print & Place on Cashier Tablet)</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
          <div>
            <span className="text-slate-600 block">Tablet Frozen?</span>
            <strong>Pull down screen to reload page (F5)</strong>
          </div>
          <div>
            <span className="text-slate-600 block">24/7 Store Support:</span>
            <strong>{MANUAL_META.supportHotline}</strong>
          </div>
          <div>
            <span className="text-slate-600 block">WhatsApp Tech Lead:</span>
            <strong>{MANUAL_META.emergencyWhatsapp}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
