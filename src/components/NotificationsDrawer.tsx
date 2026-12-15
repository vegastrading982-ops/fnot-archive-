import React from 'react';
import { X, Bell, CheckCircle2, MessageSquare, HardDrive, Archive, Film } from 'lucide-react';

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'offload' | 'comment' | 'approval' | 'archive';
  read: boolean;
  targetTab?: string;
  targetId?: string;
}

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAllAsRead: () => void;
  onNotificationClick: (item: NotificationItem) => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllAsRead,
  onNotificationClick
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div 
          className="w-screen max-w-md bg-[#090A0C] border-l border-[#1B2027] shadow-2xl flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-5 px-6 bg-[#12151A] border-b border-[#1B2027] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Bell className="w-4 h-4 text-[#C5A46A]" />
              <h2 className="text-sm font-semibold text-[#F3F0E9] uppercase tracking-wider font-mono">
                Department Dispatches
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onMarkAllAsRead}
                className="text-[11px] font-mono text-[#C5A46A] hover:underline"
              >
                Mark Read
              </button>
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-[#9299A4] hover:text-[#F3F0E9] hover:bg-[#1B2027]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {notifications.map((item) => (
              <div
                key={item.id}
                onClick={() => onNotificationClick(item)}
                className={`p-4 rounded-xl border transition-all cursor-pointer group ${
                  item.read
                    ? 'bg-[#12151A]/60 border-[#1B2027] opacity-75'
                    : 'bg-[#12151A] border-[#C5A46A]/40 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#090A0C] border border-[#1B2027] flex items-center justify-center text-[#C5A46A] shrink-0 mt-0.5">
                    {item.type === 'offload' && <HardDrive className="w-3.5 h-3.5" />}
                    {item.type === 'comment' && <MessageSquare className="w-3.5 h-3.5" />}
                    {item.type === 'approval' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                    {item.type === 'archive' && <Archive className="w-3.5 h-3.5" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-semibold text-[#F3F0E9] group-hover:text-[#C5A46A] transition-colors truncate">
                        {item.title}
                      </h4>
                      {!item.read && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C5A46A] shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-[#9299A4] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                    <span className="text-[10px] font-mono text-[#9299A4]/70 mt-2 block">
                      {item.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-[#1B2027] bg-[#12151A] text-center text-[10px] font-mono text-[#9299A4]">
            FNOT TSDEIK · Internal Secure Comms Channel
          </div>
        </div>
      </div>
    </div>
  );
};
