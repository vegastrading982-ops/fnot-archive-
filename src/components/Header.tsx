import React from 'react';
import { 
  Search, 
  Plus, 
  UploadCloud, 
  Bell, 
  Video, 
  SlidersHorizontal,
  Sparkles
} from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCreateProjectClick: () => void;
  onUploadMediaClick: () => void;
  onToggleNotifications: () => void;
  unreadNotificationsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  searchQuery,
  onSearchChange,
  onCreateProjectClick,
  onUploadMediaClick,
  onToggleNotifications,
  unreadNotificationsCount
}) => {
  const getTabLabel = (tab: string) => {
    switch (tab) {
      case 'dashboard': return 'Department Dashboard';
      case 'projects': return 'My Mezmur Projects';
      case 'pending': return 'Pending Projects (Pre-Production)';
      case 'production': return 'Production Workspace';
      case 'media': return 'Media Library';
      case 'review': return 'Review & Approval';
      case 'deliverables': return 'Final Deliverables';
      case 'archive': return 'Mezmur Video Archive';
      case 'activity': return 'Activity History';
      case 'storage': return 'Storage Management';
      default: return 'Camera & Editing Workspace';
    }
  };

  return (
    <header className="h-16 bg-[#090A0C]/90 backdrop-blur-md border-b border-[#1B2027] px-8 flex items-center justify-between gap-6 shrink-0 z-20 sticky top-0">
      {/* Breadcrumb Trail */}
      <div className="flex items-center gap-2.5 text-xs">
        <span className="font-display font-semibold tracking-wider text-[#9299A4] uppercase">
          FNOT TSDEIK
        </span>
        <span className="text-[#9299A4]/40">/</span>
        <span className="font-mono text-[11px] text-[#C5A46A] tracking-wider uppercase">
          Camera & Editing
        </span>
        <span className="text-[#9299A4]/40">/</span>
        <span className="font-medium text-[#F3F0E9]">
          {getTabLabel(currentTab)}
        </span>
      </div>

      {/* Center Search Input */}
      <div className="flex-1 max-w-md relative">
        <Search className="w-4 h-4 text-[#9299A4] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search EOTC Mezmur titles, Zemari/Zemarit, Kebero rolls, codecs, LUTs..."
          className="w-full bg-[#12151A] text-xs text-[#F3F0E9] placeholder-[#9299A4]/60 pl-9 pr-4 py-2 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]/60 transition-colors"
        />
        {searchQuery && (
          <button 
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#9299A4] hover:text-[#F3F0E9]"
          >
            Clear
          </button>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Studio Status Pill (Informational) */}
        <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#12151A] border border-[#1B2027] text-[11px] text-[#9299A4]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A46A]" />
          <span className="font-mono">Suite 01 · 4K Rec.709 Calibrated</span>
        </div>

        {/* Notifications Button */}
        <button
          onClick={onToggleNotifications}
          className="relative p-2 rounded-lg bg-[#12151A] border border-[#1B2027] text-[#9299A4] hover:text-[#C5A46A] hover:border-[#C5A46A]/40 transition-colors"
          title="Department Notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadNotificationsCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C5A46A] text-[#090A0C] font-mono text-[9px] font-bold flex items-center justify-center">
              {unreadNotificationsCount}
            </span>
          )}
        </button>

        {/* Upload Media Action */}
        <button
          onClick={onUploadMediaClick}
          className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#F3F0E9] bg-[#12151A] hover:bg-[#1B2027] border border-[#C5A46A]/30 hover:border-[#C5A46A]/60 rounded-lg transition-all shadow-sm"
        >
          <UploadCloud className="w-3.5 h-3.5 text-[#C5A46A]" />
          <span>Upload Media</span>
        </button>

        {/* Create Song Project Action */}
        <button
          onClick={onCreateProjectClick}
          className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#090A0C] bg-[#C5A46A] hover:bg-[#D4B67D] rounded-lg transition-all shadow-md shadow-[#C5A46A]/10 active:scale-[0.98]"
        >
          <Plus className="w-4 h-4 text-[#090A0C] stroke-[2.5]" />
          <span>Create Mezmur Project</span>
        </button>
      </div>
    </header>
  );
};
