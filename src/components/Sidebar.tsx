import React from 'react';
import { 
  Film, 
  Layers, 
  Clock, 
  Sliders, 
  FolderGit2, 
  CheckCircle2, 
  HardDrive, 
  Archive, 
  History, 
  Database, 
  Video,
  Disc3,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  activeProductionsCount: number;
  pendingProjectsCount: number;
  reviewsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  activeProductionsCount,
  pendingProjectsCount,
  reviewsCount
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Layers },
    { id: 'projects', label: 'My Mezmur Projects', icon: Film, badge: 7 },
    { id: 'pending', label: 'Pending Projects', icon: Clock, badge: pendingProjectsCount },
    { id: 'production', label: 'Production Workspace', icon: Sliders, badge: activeProductionsCount },
    { id: 'media', label: 'Media Library', icon: FolderGit2, badge: 10 },
    { id: 'review', label: 'Review & Approval', icon: CheckCircle2, badge: reviewsCount },
    { id: 'deliverables', label: 'Final Deliverables', icon: Video, badge: 7 },
    { id: 'archive', label: 'Mezmur Video Archive', icon: Archive, badge: 86 },
    { id: 'activity', label: 'Activity History', icon: History },
    { id: 'storage', label: 'Storage Management', icon: HardDrive }
  ];

  return (
    <aside className="w-72 bg-[#090A0C] border-r border-[#1B2027] flex flex-col h-screen shrink-0 select-none">
      {/* Brand Header */}
      <div className="p-6 border-b border-[#1B2027]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1B2027] to-[#12151A] border border-[#C5A46A]/40 flex items-center justify-center text-[#C5A46A] shadow-lg shadow-black/40">
            <Disc3 className="w-5 h-5 text-[#C5A46A] animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold tracking-wider text-sm text-[#F3F0E9]">
                FNOT TSDEIK
              </span>
            </div>
            <p className="text-[11px] font-mono tracking-widest text-[#C5A46A] uppercase font-semibold">
              FNOT-Archive
            </p>
          </div>
        </div>

        {/* Department Badge Lockup */}
        <div className="mt-4 pt-3 border-t border-[#1B2027]/70 flex items-center justify-between">
          <div>
            <span className="text-[10px] tracking-widest uppercase font-mono text-[#9299A4] block">
              Department
            </span>
            <span className="text-xs font-semibold text-[#F3F0E9] tracking-wide">
              CAMERA & EDITING
            </span>
          </div>
          <span className="text-[10px] font-mono text-[#C5A46A] bg-[#C5A46A]/10 px-2 py-0.5 rounded border border-[#C5A46A]/20">
            Internal Suite
          </span>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <div className="px-3 pb-2 text-[10px] uppercase font-mono tracking-wider text-[#9299A4]/60">
          Workspace Navigation
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all group ${
                isActive
                  ? 'bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/30 shadow-sm'
                  : 'text-[#9299A4] hover:text-[#F3F0E9] hover:bg-[#12151A]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 transition-colors ${
                    isActive ? 'text-[#C5A46A]' : 'text-[#9299A4] group-hover:text-[#F3F0E9]'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span
                  className={`text-[10px] font-mono tabular-nums px-1.5 py-0.5 rounded ${
                    isActive
                      ? 'bg-[#C5A46A]/20 text-[#C5A46A]'
                      : 'bg-[#12151A] text-[#9299A4] group-hover:text-[#F3F0E9]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Storage & RAID Quick Status */}
      <div className="p-4 mx-3 mb-3 bg-[#12151A] rounded-xl border border-[#1B2027]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-medium text-[#F3F0E9] flex items-center gap-1.5">
            <HardDrive className="w-3.5 h-3.5 text-[#C5A46A]" />
            Studio RAID Storage
          </span>
          <span className="text-[10px] font-mono text-[#9299A4]">65.8% Full</span>
        </div>
        <div className="w-full bg-[#1B2027] h-1.5 rounded-full overflow-hidden">
          <div 
            className="bg-gradient-to-r from-[#C5A46A] to-[#D4B67D] h-full rounded-full transition-all duration-500" 
            style={{ width: '65.8%' }} 
          />
        </div>
        <div className="flex justify-between items-center mt-2 text-[10px] font-mono text-[#9299A4]">
          <span>84.2 TB used</span>
          <span>128 TB pool</span>
        </div>
      </div>

      {/* User Lead Profile Card */}
      <div className="p-4 border-t border-[#1B2027] bg-[#090A0C] flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C5A46A] to-[#8C6D39] text-[#090A0C] font-semibold text-xs flex items-center justify-center font-mono shrink-0 shadow-md">
            DM
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#F3F0E9] truncate">Dawit Mengistu</p>
            <p className="text-[10px] text-[#C5A46A] truncate">Lead Cinematographer</p>
          </div>
        </div>
        <button 
          onClick={() => onSelectTab('storage')}
          title="Open Storage & Specs"
          className="text-[#9299A4] hover:text-[#C5A46A] p-1.5 rounded-md hover:bg-[#12151A] transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
};
