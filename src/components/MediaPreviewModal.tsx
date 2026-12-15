import React, { useState } from 'react';
import { 
  X, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  Sliders, 
  Download, 
  Share2, 
  CheckCircle2, 
  Maximize2, 
  Film, 
  Camera, 
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { MediaAsset } from '../types';

interface MediaPreviewModalProps {
  asset: MediaAsset | null;
  onClose: () => void;
  onOpenReviewSuite?: (projectId: string) => void;
}

export const MediaPreviewModal: React.FC<MediaPreviewModalProps> = ({
  asset,
  onClose,
  onOpenReviewSuite
}) => {
  if (!asset) return null;

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeLut, setActiveLut] = useState<'Rec709' | 'FNOT_Gold' | 'Raw_Log'>('FNOT_Gold');
  const [currentTimecode, setCurrentTimecode] = useState<string>(asset.timecodeStart || '01:04:22:00');
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  const handleDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-5xl bg-[#090A0C] border border-[#1B2027] rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="p-4 px-6 bg-[#12151A] border-b border-[#1B2027] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-xs text-[#C5A46A] bg-[#C5A46A]/10 px-2 py-0.5 rounded border border-[#C5A46A]/20 shrink-0">
              {asset.format}
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-[#F3F0E9] truncate">
                {asset.name}
              </h2>
              <p className="text-[11px] text-[#9299A4] truncate">
                Production: <span className="text-[#C5A46A]">{asset.projectTitle}</span> · {asset.artist}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#9299A4] hover:text-[#F3F0E9] hover:bg-[#1B2027] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content Split: Player on Left, Tech Specs Drawer on Right */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-3">
          {/* Left 2 Cols: Cinematic Viewport */}
          <div className="lg:col-span-2 bg-black flex flex-col justify-between p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#1B2027]">
            <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#12151A] border border-[#1B2027] shadow-inner group">
              <img
                src={asset.thumbnail}
                alt={asset.name}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-all duration-300 ${
                  activeLut === 'Raw_Log' 
                    ? 'saturate-50 contrast-75 brightness-110' 
                    : activeLut === 'FNOT_Gold' 
                    ? 'contrast-110 saturate-105 sepia-[0.12]' 
                    : 'contrast-100 saturate-100'
                }`}
              />

              {/* Cinema Camera Overlay HUD (REC, Battery, Timecode, ISO) */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-[#F3F0E9] pointer-events-none">
                <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded">
                  <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-red-500 animate-pulse' : 'bg-[#C5A46A]'}`} />
                  <span>{isPlaying ? 'PLAY' : 'STANDBY'}</span>
                </div>
                <div className="bg-black/60 backdrop-blur-sm px-3 py-1 rounded text-[#C5A46A] tracking-widest font-bold">
                  {currentTimecode}
                </div>
              </div>

              {/* Center Play Overlay */}
              <div 
                onClick={() => setIsPlaying(!isPlaying)}
                className="absolute inset-0 flex items-center justify-center cursor-pointer group-hover:bg-black/20 transition-colors"
              >
                <div className="w-14 h-14 rounded-full bg-[#090A0C]/80 border border-[#C5A46A]/50 text-[#C5A46A] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  {isPlaying ? (
                    <Pause className="w-6 h-6 fill-current" />
                  ) : (
                    <Play className="w-6 h-6 fill-current ml-1" />
                  )}
                </div>
              </div>

              {/* Bottom Scrim with LUT Mode indicator */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-[#9299A4] pointer-events-none">
                <span className="bg-black/70 px-2 py-0.5 rounded text-[#F3F0E9]">
                  {asset.resolution || '4K UHD'} · {asset.aspectRatio || '16:9'}
                </span>
                <span className="bg-black/70 px-2 py-0.5 rounded text-[#C5A46A]">
                  LUT: {activeLut === 'FNOT_Gold' ? 'FNOT Tsdeik Gold Print' : activeLut}
                </span>
              </div>
            </div>

            {/* Video Transport Controls */}
            <div className="mt-4 p-3 bg-[#12151A] rounded-xl border border-[#1B2027] space-y-2">
              {/* Scrubber Bar */}
              <div className="w-full bg-[#1B2027] h-2 rounded-full overflow-hidden cursor-pointer">
                <div className="bg-gradient-to-r from-[#C5A46A] to-[#D4B67D] h-full w-2/5 rounded-full" />
              </div>

              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-1.5 rounded-lg bg-[#090A0C] text-[#F3F0E9] hover:text-[#C5A46A] border border-[#1B2027]"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button 
                    onClick={() => setCurrentTimecode('01:00:00:00')}
                    className="p-1.5 rounded-lg bg-[#090A0C] text-[#9299A4] hover:text-[#F3F0E9] border border-[#1B2027]"
                    title="Reset to Head"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] font-mono text-[#9299A4] ml-1">
                    {currentTimecode} / {asset.duration || '00:04:30:00'}
                  </span>
                </div>

                {/* LUT Mode Switcher */}
                <div className="flex items-center gap-1 p-0.5 bg-[#090A0C] rounded-lg border border-[#1B2027] text-[10px] font-mono">
                  <button
                    onClick={() => setActiveLut('FNOT_Gold')}
                    className={`px-2 py-1 rounded transition-colors ${
                      activeLut === 'FNOT_Gold' ? 'bg-[#1B2027] text-[#C5A46A] font-bold' : 'text-[#9299A4]'
                    }`}
                  >
                    Gold Print LUT
                  </button>
                  <button
                    onClick={() => setActiveLut('Rec709')}
                    className={`px-2 py-1 rounded transition-colors ${
                      activeLut === 'Rec709' ? 'bg-[#1B2027] text-[#C5A46A] font-bold' : 'text-[#9299A4]'
                    }`}
                  >
                    Rec.709
                  </button>
                  <button
                    onClick={() => setActiveLut('Raw_Log')}
                    className={`px-2 py-1 rounded transition-colors ${
                      activeLut === 'Raw_Log' ? 'bg-[#1B2027] text-[#C5A46A] font-bold' : 'text-[#9299A4]'
                    }`}
                  >
                    Log Raw
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Col: Technical Metadata Drawer */}
          <div className="p-6 bg-[#090A0C] flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#9299A4] block">
                  Asset Classification
                </span>
                <h3 className="text-sm font-bold text-[#F3F0E9] mt-0.5">
                  {asset.category}
                </h3>
                <p className="text-xs text-[#C5A46A] font-mono mt-0.5">
                  ID: {asset.id} · File Size: {asset.fileSize}
                </p>
              </div>

              {/* Camera & Lens Specs */}
              <div className="space-y-2.5 pt-3 border-t border-[#1B2027] text-xs">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#9299A4] block">
                  Camera Log & Optical Profile
                </span>
                
                <div className="p-2.5 rounded-lg bg-[#12151A] border border-[#1B2027] space-y-1">
                  <div className="flex justify-between">
                    <span className="text-[#9299A4]">Camera Unit:</span>
                    <span className="text-[#F3F0E9] font-medium">{asset.camera || 'ARRI Master Unit'}</span>
                  </div>
                  {asset.lens && (
                    <div className="flex justify-between">
                      <span className="text-[#9299A4]">Lens / Glass:</span>
                      <span className="text-[#F3F0E9]">{asset.lens}</span>
                    </div>
                  )}
                  {asset.fps && (
                    <div className="flex justify-between">
                      <span className="text-[#9299A4]">Capture Speed:</span>
                      <span className="text-[#C5A46A] font-mono">{asset.fps} fps</span>
                    </div>
                  )}
                  {asset.iso && (
                    <div className="flex justify-between">
                      <span className="text-[#9299A4]">Sensor Rating:</span>
                      <span className="text-[#F3F0E9] font-mono">ISO {asset.iso}</span>
                    </div>
                  )}
                  {asset.shutter && (
                    <div className="flex justify-between">
                      <span className="text-[#9299A4]">Shutter Angle:</span>
                      <span className="text-[#F3F0E9] font-mono">{asset.shutter}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Sound & Ingestion Checksum */}
              <div className="space-y-2 pt-2 border-t border-[#1B2027] text-xs">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#9299A4] block">
                  Audio & Verification
                </span>
                <p className="text-[11px] text-[#9299A4]">
                  {asset.audioTracks || 'Dual-system sync: 24-bit 96kHz LPCM'}
                </p>
                <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>DIT Verified Checksum: xxHash64 Match</span>
                </div>
              </div>

              {/* Uploaded By */}
              <div className="text-xs text-[#9299A4]">
                <span className="block text-[10px] font-mono uppercase">Ingested by:</span>
                <span className="text-[#F3F0E9]">{asset.uploadedBy}</span> on {asset.uploadDate}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-[#1B2027] space-y-2">
              {downloadSuccess && (
                <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs text-center font-mono">
                  Master file download initiated!
                </div>
              )}

              <button
                onClick={handleDownload}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-[#090A0C] bg-[#C5A46A] hover:bg-[#D4B67D] rounded-lg transition-all shadow"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Master ({asset.fileSize})</span>
              </button>

              {onOpenReviewSuite && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenReviewSuite(asset.projectId);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-[#F3F0E9] bg-[#12151A] hover:bg-[#1B2027] border border-[#1B2027] rounded-lg transition-colors"
                >
                  <Sliders className="w-3.5 h-3.5 text-[#C5A46A]" />
                  <span>Open in Review Suite</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
