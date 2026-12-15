import React, { useState } from 'react';
import { 
  History, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  HardDrive, 
  Film, 
  Sliders, 
  Video, 
  Archive 
} from 'lucide-react';
import { ActivityLog } from '../types';

interface ActivityHistoryViewProps {
  logs: ActivityLog[];
  searchQuery: string;
}

export const ActivityHistoryView: React.FC<ActivityHistoryViewProps> = ({
  logs,
  searchQuery
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', 'Offload', 'Edit', 'Grade', 'Review', 'Export', 'Archive'];

  const filteredLogs = logs.filter((log) => {
    const matchesCategory = selectedCategory === 'ALL' || log.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesQuery = 
      log.action.toLowerCase().includes(q) ||
      log.target.toLowerCase().includes(q) ||
      log.user.toLowerCase().includes(q) ||
      log.role.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1B2027]">
        <div>
          <span className="text-[10px] font-mono tracking-widest uppercase text-[#C5A46A] block">
            CAMERA & EDITING · AUDIT & LOGGING TRAIL
          </span>
          <h1 className="text-2xl font-display font-bold text-[#F3F0E9] mt-0.5">
            Department Activity History
          </h1>
          <p className="text-xs text-[#9299A4] mt-0.5">
            Real-time chronological ledger of DIT offloads, checksum verifications, color grading renders, and archival handoffs.
          </p>
        </div>

        <div className="text-xs font-mono text-[#C5A46A] bg-[#12151A] px-3 py-1.5 rounded-lg border border-[#1B2027]">
          {filteredLogs.length} Logged Events
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                isSelected
                  ? 'bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/40 font-medium'
                  : 'bg-[#12151A] text-[#9299A4] hover:text-[#F3F0E9] border border-[#1B2027]'
              }`}
            >
              {cat === 'ALL' ? 'All Activities' : cat}
            </button>
          );
        })}
      </div>

      {/* Activity Timeline List */}
      <div className="bg-[#12151A] rounded-2xl border border-[#1B2027] overflow-hidden">
        <div className="divide-y divide-[#1B2027]">
          {filteredLogs.map((log) => (
            <div
              key={log.id}
              className="p-4 sm:p-5 hover:bg-[#1B2027]/30 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-xl bg-[#090A0C] border border-[#1B2027] flex items-center justify-center text-[#C5A46A] shrink-0 mt-0.5">
                  {log.category === 'Offload' && <HardDrive className="w-4 h-4" />}
                  {log.category === 'Edit' && <Film className="w-4 h-4" />}
                  {log.category === 'Grade' && <Sliders className="w-4 h-4" />}
                  {log.category === 'Review' && <CheckCircle2 className="w-4 h-4" />}
                  {log.category === 'Export' && <Video className="w-4 h-4" />}
                  {log.category === 'Archive' && <Archive className="w-4 h-4" />}
                </div>

                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-bold text-[#F3F0E9]">{log.action}</span>
                    <span className="text-[10px] font-mono px-2 py-0.2 rounded bg-[#090A0C] text-[#C5A46A] border border-[#1B2027]">
                      {log.category}
                    </span>
                  </div>
                  <p className="text-xs text-[#9299A4] mt-1 font-mono">
                    {log.target}
                  </p>
                  <p className="text-[11px] text-[#9299A4]/80 mt-1">
                    Operated by <span className="text-[#F3F0E9] font-medium">{log.user}</span> ({log.role})
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0 font-mono text-xs">
                <span className="text-[#F3F0E9] block font-semibold">{log.time}</span>
                <span className="text-[10px] text-[#9299A4]">{log.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
