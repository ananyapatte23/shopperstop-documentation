import React, { useState, useEffect } from 'react';
import { ONBOARDING_CHECKLIST } from '../data/manualData';
import { CheckSquare, Filter, RefreshCw, CheckCircle2, ShieldCheck, Printer, Calendar, UserCheck } from 'lucide-react';

export const ChecklistTracker: React.FC = () => {
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('axionik_checklist_state');
    return saved ? JSON.parse(saved) : ['chk-1', 'chk-2', 'chk-3', 'chk-4'];
  });

  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [timelineFilter, setTimelineFilter] = useState<string>('All');

  useEffect(() => {
    localStorage.setItem('axionik_checklist_state', JSON.stringify(completedIds));
  }, [completedIds]);

  const toggleCheck = (id: string) => {
    if (completedIds.includes(id)) {
      setCompletedIds(completedIds.filter(i => i !== id));
    } else {
      setCompletedIds([...completedIds, id]);
    }
  };

  const resetChecklist = () => {
    setCompletedIds([]);
  };

  const filteredItems = ONBOARDING_CHECKLIST.filter(item => {
    if (roleFilter !== 'All' && item.role !== roleFilter) return false;
    if (timelineFilter !== 'All' && item.timeline !== timelineFilter) return false;
    return true;
  });

  const percentage = Math.round((completedIds.length / ONBOARDING_CHECKLIST.length) * 100);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-[#C41E3A] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2">
            <ShieldCheck className="w-3 h-3" />
            <span>Store Onboarding Protocol</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">15-Step Onboarding & Go-Live Checklist</h2>
          <p className="text-xs text-slate-400 mt-1">
            Track daily deployment milestones from Day 1 hardware unboxing to Day 7 official store go-live sign-off.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={resetChecklist}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold px-3 py-2 rounded-xl flex items-center space-x-1.5 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Progress</span>
          </button>
        </div>
      </div>

      {/* Progress Bar Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-3 text-xs font-bold text-slate-800">
          <span className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-[#C41E3A]" />
            <span>Onboarding Status: {completedIds.length} of {ONBOARDING_CHECKLIST.length} Tasks Completed</span>
          </span>
          <span className="text-[#C41E3A] text-sm font-black">{percentage}% Complete</span>
        </div>

        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden mb-6">
          <div
            className="bg-[#C41E3A] h-3 transition-all duration-300 rounded-full"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
          {/* Role Filter */}
          <div className="flex items-center space-x-2">
            <UserCheck className="w-4 h-4 text-slate-500" />
            <span className="font-bold text-slate-700">Responsibility:</span>
            {['All', 'AXIONIK Team', 'Store Owner', 'Joint'].map(role => (
              <button
                key={role}
                onClick={() => setRoleFilter(role)}
                className={`px-3 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                  roleFilter === role ? 'bg-[#C41E3A] text-white' : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-300'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          {/* Timeline Filter */}
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-slate-500" />
            <span className="font-bold text-slate-700">Day:</span>
            {['All', 'Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'].map(day => (
              <button
                key={day}
                onClick={() => setTimelineFilter(day)}
                className={`px-2.5 py-1 rounded-lg font-semibold text-[11px] transition-colors cursor-pointer ${
                  timelineFilter === day ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-300'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Checklist Items Grid */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
        {filteredItems.map((chk) => {
          const isChecked = completedIds.includes(chk.id);
          return (
            <div
              key={chk.id}
              onClick={() => toggleCheck(chk.id)}
              className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start space-x-4 ${
                isChecked
                  ? 'bg-emerald-50/50 border-emerald-200 opacity-90'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/80'
              }`}
            >
              <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300 bg-white'
              }`}>
                {isChecked && <CheckCircle2 className="w-4 h-4" />}
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className={`font-bold text-sm ${isChecked ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                    Step {chk.step}: {chk.task}
                  </h4>
                  <div className="flex items-center space-x-2">
                    <span className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded border border-slate-200">
                      {chk.timeline}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      chk.role === 'AXIONIK Team' ? 'bg-red-100 text-[#C41E3A]' : chk.role === 'Store Owner' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                    }`}>
                      {chk.role}
                    </span>
                  </div>
                </div>

                <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                  {chk.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
