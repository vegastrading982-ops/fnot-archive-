import React, { useState } from 'react';
import { 
  Video, 
  Download, 
  CheckCircle2, 
  Film, 
  Smartphone, 
  Youtube, 
  Image as ImageIcon, 
  Sparkles,
  Search,
  ExternalLink,
  Copy,
  Check
} from 'lucide-react';
import { FinalDeliverable } from '../types';

interface FinalDeliverablesViewProps {
  deliverables: FinalDeliverable[];
  searchQuery: string;
}

export const FinalDeliverablesView: React.FC<FinalDeliverablesViewProps> = ({
  deliverables,
  searchQuery
}) => {
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadSuccessId, setDownloadSuccessId] = useState<string | null>(null);

  const types = [
    { id: 'ALL', label: 'All Deliverables' },
    { id: 'Full music video', label: 'Full 4K Masters' },
    { id: 'YouTube version', label: 'YouTube Releases' },
    { id: 'Social media version', label: 'Social 9:16 Cuts' },
    { id: 'Short teaser', label: 'Teasers & Trailers' },
    { id: 'Behind-the-scenes', label: 'BTS Documentaries' },
    { id: 'Cover artwork', label: 'Cover Artwork' },
    { id: 'Promotional photography', label: 'Press Photography' },
  ];

  const filteredDeliverables = deliverables.filter((item) => {
    const matchesType = selectedType === 'ALL' || item.type === selectedType;
    const q = searchQuery.toLowerCase();
    const matchesQuery = 
      item.title.toLowerCase().includes(q) ||
      item.artist.toLowerCase().includes(q) ||
      item.projectTitle.toLowerCase().includes(q) ||
      item.format.toLowerCase().includes(q) ||
      item.resolution.toLowerCase().includes(q);
    return matchesType && matchesQuery;
  });

  const handleCopyLink = (id: string) => {
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleDownload = (id: string) => {
    setDownloadSuccessId(id);
    setTimeout(() => setDownloadSuccessId(null), 3000);
  };

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1B2027]">
        <div>
          <span className="text-[10px] font-mono tracking-widest uppercase text-[#C5A46A] block">
            FNOT TSDEIK · CAMERA & EDITING EXPORT REPOSITORY
          </span>
          <h1 className="text-2xl font-display font-bold text-[#F3F0E9] mt-0.5">
            Final Deliverables & Broadcast Exports
          </h1>
          <p className="text-xs text-[#9299A4] mt-0.5">
            Completed music video packages formatted for cinema exhibition, YouTube 4K HDR, vertical social reels, and press distribution.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-[#C5A46A] bg-[#12151A] px-3 py-1.5 rounded-lg border border-[#1B2027]">
            {deliverables.length} Verified Master Packages
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        {types.map((type) => {
          const count = type.id === 'ALL'
            ? deliverables.length
            : deliverables.filter(d => d.type === type.id).length;
          const isSelected = selectedType === type.id;
          return (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                isSelected
                  ? 'bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/40 font-medium shadow-sm'
                  : 'bg-[#12151A] text-[#9299A4] hover:text-[#F3F0E9] border border-[#1B2027]'
              }`}
            >
              <span>{type.label}</span>
              <span className="text-[10px] font-mono text-[#9299A4] bg-[#090A0C] px-1.5 py-0.2 rounded">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Deliverables Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDeliverables.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-2xl bg-[#12151A] border border-[#1B2027] hover:border-[#C5A46A]/50 transition-all flex flex-col justify-between shadow-lg space-y-4"
          >
            <div>
              {/* Thumbnail with specs HUD */}
              <div className="relative h-44 w-full rounded-xl overflow-hidden bg-[#090A0C] mb-3">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12151A] via-transparent to-transparent" />

                <div className="absolute top-2.5 left-2.5 right-2.5 flex justify-between items-center text-[10px] font-mono">
                  <span className="bg-[#090A0C]/90 text-[#C5A46A] px-2 py-0.5 rounded border border-[#C5A46A]/20">
                    {item.type}
                  </span>
                  <span className="bg-[#090A0C]/90 text-[#F3F0E9] px-2 py-0.5 rounded">
                    {item.fileSize}
                  </span>
                </div>

                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex justify-between items-center text-[10px] font-mono text-[#F3F0E9]">
                  <span className="bg-black/70 px-2 py-0.5 rounded">{item.resolution}</span>
                  <span className="text-[#C5A46A] bg-black/70 px-2 py-0.5 rounded">{item.duration}</span>
                </div>
              </div>

              {/* Title & Artist */}
              <h3 className="text-sm font-semibold text-[#F3F0E9] leading-snug">
                {item.title}
              </h3>
              <p className="text-xs text-[#9299A4] mt-0.5">
                Mezmur: <span className="text-[#C5A46A]">{item.projectTitle}</span> · {item.artist}
              </p>

              {/* Technical Export Spec Table */}
              <div className="mt-4 p-3 rounded-xl bg-[#090A0C] border border-[#1B2027] space-y-1.5 text-[11px] font-mono">
                <div className="flex justify-between">
                  <span className="text-[#9299A4]">Format:</span>
                  <span className="text-[#F3F0E9]">{item.format}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9299A4]">Aspect Ratio:</span>
                  <span className="text-[#F3F0E9]">{item.aspectRatio}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9299A4]">Color Space:</span>
                  <span className="text-[#C5A46A] truncate max-w-[170px]">{item.colorSpace}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9299A4]">Completed:</span>
                  <span className="text-[#F3F0E9]">{item.completionDate}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-[#1B2027] flex items-center justify-between gap-2">
              <button
                onClick={() => handleCopyLink(item.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#9299A4] hover:text-[#F3F0E9] bg-[#090A0C] rounded-lg border border-[#1B2027] transition-colors"
                title="Copy Master Manifest Link"
              >
                {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === item.id ? 'Copied' : 'Share'}</span>
              </button>

              <button
                onClick={() => handleDownload(item.id)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#090A0C] bg-[#C5A46A] hover:bg-[#D4B67D] rounded-lg transition-all shadow"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{downloadSuccessId === item.id ? 'Initiated...' : 'Export File'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
