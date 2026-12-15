import React, { useState } from 'react';
import { X, UploadCloud, Film, Camera, CheckCircle2, HardDrive, RefreshCw } from 'lucide-react';
import { MediaAsset, AssetCategory, SongProject } from '../types';
import { CHOIR_SOUNDSTAGE_IMAGE } from '../data/mockData';

interface UploadMediaModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: SongProject[];
  onUploadSuccess: (asset: MediaAsset) => void;
}

export const UploadMediaModal: React.FC<UploadMediaModalProps> = ({
  isOpen,
  onClose,
  projects,
  onUploadSuccess
}) => {
  if (!isOpen) return null;

  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || 'FN-2026-089');
  const [category, setCategory] = useState<AssetCategory>('Raw camera footage');
  const [fileName, setFileName] = useState('');
  const [format, setFormat] = useState('ARRIRAW (.ari)');
  const [resolution, setResolution] = useState('4448 x 1856 (4.5K)');
  const [fileSize, setFileSize] = useState('38.4 GB');
  const [camera, setCamera] = useState('ARRI Alexa Mini LF');
  const [lens, setLens] = useState('Atlas Orion 40mm T2.0 Anamorphic');
  const [fps, setFps] = useState('24.00 fps');
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const targetProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const handleStartUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    setUploadProgress(15);
    setStatusMessage('Reading camera card & computing xxHash64 checksum...');

    setTimeout(() => {
      setUploadProgress(45);
      setStatusMessage('Ingesting to High-Speed NVMe Scratch RAID...');
    }, 600);

    setTimeout(() => {
      setUploadProgress(85);
      setStatusMessage('Verifying bit parity and generating ProRes proxy...');
    }, 1200);

    setTimeout(() => {
      setUploadProgress(100);
      setStatusMessage('Ingestion complete! Checksum verified.');

      const newAsset: MediaAsset = {
        id: `MA-${Math.floor(100 + Math.random() * 900)}`,
        name: fileName.trim() || `${targetProject.title.toUpperCase().replace(/\s+/g, '_')}_ROLL_A${Math.floor(10 + Math.random() * 90)}.ari`,
        category,
        projectId: targetProject.id,
        projectTitle: targetProject.title,
        artist: targetProject.artist,
        thumbnail: targetProject.coverImage || CHOIR_SOUNDSTAGE_IMAGE,
        format: format.split(' ')[0],
        resolution,
        aspectRatio: targetProject.aspectRatio,
        duration: '00:05:12:00',
        fileSize: fileSize.trim() || '42.0 GB',
        uploadDate: '2026-11-09',
        uploadedBy: 'Dawit Mengistu (Cinematographer)',
        camera,
        lens,
        fps: 24.0,
        timecodeStart: '01:12:00:00',
        timecodeEnd: '01:17:12:00',
        audioTracks: 'Stereo Soundstage Ambient + Guide Track',
        status: 'Verified Checksum xxHash64'
      };

      setTimeout(() => {
        onUploadSuccess(newAsset);
        setIsUploading(false);
        onClose();
      }, 500);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-xl bg-[#090A0C] border border-[#1B2027] rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 px-6 bg-[#12151A] border-b border-[#1B2027] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#C5A46A] uppercase block font-semibold">
              CAMERA & DIT STATION · MEDIA INGESTION
            </span>
            <h2 className="text-lg font-display font-bold text-[#F3F0E9] mt-0.5">
              Upload Media / Camera Card Dump
            </h2>
          </div>
          <button
            onClick={onClose}
            disabled={isUploading}
            className="p-1.5 rounded-lg text-[#9299A4] hover:text-[#F3F0E9] hover:bg-[#1B2027] transition-colors disabled:opacity-40"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleStartUpload} className="p-6 space-y-4 text-xs overflow-y-auto">
          {/* Target Project */}
          <div className="space-y-1.5">
            <label className="text-[#F3F0E9] font-medium block">
              Associated Ethiopian Orthodox Mezmur Production*
            </label>
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              disabled={isUploading}
              className="w-full bg-[#12151A] text-xs text-[#F3F0E9] p-2.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} ({p.artist}) — {p.id}
                </option>
              ))}
            </select>
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <label className="text-[#F3F0E9] font-medium block">
              Media Asset Category*
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as AssetCategory)}
              disabled={isUploading}
              className="w-full bg-[#12151A] text-xs text-[#F3F0E9] p-2.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
            >
              <option value="Raw camera footage">Raw camera footage</option>
              <option value="Music video footage">Music video footage</option>
              <option value="Behind-the-scenes footage">Behind-the-scenes footage</option>
              <option value="Photography">Photography</option>
              <option value="Edited music videos">Edited music videos</option>
              <option value="Color-graded videos">Color-graded videos</option>
              <option value="Teasers and trailers">Teasers and trailers</option>
              <option value="Final exports">Final exports</option>
              <option value="Project source files">Project source files</option>
              <option value="Production documents">Production documents</option>
            </select>
          </div>

          {/* File Name / Roll ID */}
          <div className="space-y-1.5">
            <label className="text-[#F3F0E9] font-medium block">
              Roll ID or Master File Name
            </label>
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              disabled={isUploading}
              placeholder="e.g. YENE_FIKIR_ROLL_A03_4K_RAW.ari"
              className="w-full bg-[#12151A] text-xs text-[#F3F0E9] font-mono p-2.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[#F3F0E9] font-medium block">
                Codec / Container Format
              </label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                disabled={isUploading}
                className="w-full bg-[#12151A] text-xs text-[#F3F0E9] p-2.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
              >
                <option value="ARRIRAW (.ari)">ARRIRAW (.ari)</option>
                <option value="REDCODE RAW (.r3d)">REDCODE RAW (.r3d)</option>
                <option value="ProRes 4444 XQ (.mov)">ProRes 4444 XQ (.mov)</option>
                <option value="ProRes 422 HQ (.mov)">ProRes 422 HQ (.mov)</option>
                <option value="H.265 / HEVC (.mp4)">H.265 / HEVC (.mp4)</option>
                <option value="RAW DNG Stills (.dng)">RAW DNG Stills (.dng)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[#F3F0E9] font-medium block">
                Card Size / Volume
              </label>
              <input
                type="text"
                value={fileSize}
                onChange={(e) => setFileSize(e.target.value)}
                disabled={isUploading}
                placeholder="e.g. 48.6 GB"
                className="w-full bg-[#12151A] text-xs text-[#F3F0E9] font-mono p-2.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[#F3F0E9] font-medium block">
                Camera Rig
              </label>
              <input
                type="text"
                value={camera}
                onChange={(e) => setCamera(e.target.value)}
                disabled={isUploading}
                className="w-full bg-[#12151A] text-xs text-[#F3F0E9] p-2.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[#F3F0E9] font-medium block">
                Lens Optics
              </label>
              <input
                type="text"
                value={lens}
                onChange={(e) => setLens(e.target.value)}
                disabled={isUploading}
                className="w-full bg-[#12151A] text-xs text-[#F3F0E9] p-2.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
              />
            </div>
          </div>

          {/* Upload Progress Animation */}
          {isUploading && (
            <div className="p-4 rounded-xl bg-[#12151A] border border-[#C5A46A]/40 space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#C5A46A] flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  {statusMessage}
                </span>
                <span className="text-[#F3F0E9] font-bold">{uploadProgress}%</span>
              </div>
              <div className="w-full bg-[#090A0C] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-[#C5A46A] to-[#D4B67D] h-full rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Footer Buttons */}
          <div className="pt-4 border-t border-[#1B2027] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isUploading}
              className="px-4 py-2 text-xs text-[#9299A4] hover:text-[#F3F0E9] transition-colors disabled:opacity-40"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUploading}
              className="flex items-center gap-2 px-5 py-2 text-xs font-semibold text-[#090A0C] bg-[#C5A46A] hover:bg-[#D4B67D] rounded-lg transition-all shadow-md disabled:opacity-50"
            >
              <UploadCloud className="w-4 h-4 stroke-[2.5]" />
              <span>{isUploading ? 'Ingesting Card...' : 'Start Card Offload'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
