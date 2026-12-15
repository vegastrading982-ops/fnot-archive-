import React, { useState } from 'react';
import { 
  Camera, 
  Sliders, 
  Film, 
  Clock, 
  Layers, 
  CheckCircle2, 
  Users, 
  UploadCloud, 
  FileText, 
  HardDrive, 
  Play, 
  Sparkles,
  ArrowRight,
  Plus
} from 'lucide-react';
import { SongProject, MediaAsset } from '../types';

interface ProductionWorkspaceViewProps {
  projects: SongProject[];
  mediaAssets: MediaAsset[];
  onSelectMedia: (asset: MediaAsset) => void;
  onOpenProjectDetail: (projectId: string) => void;
  onUploadMedia: () => void;
}

export const ProductionWorkspaceView: React.FC<ProductionWorkspaceViewProps> = ({
  projects,
  mediaAssets,
  onSelectMedia,
  onOpenProjectDetail,
  onUploadMedia
}) => {
  // Default to active production "Yene Fikir" or "Addis Nights"
  const [selectedProjectId, setSelectedProjectId] = useState<string>('FN-2026-089');
  const [activeTab, setActiveTab] = useState<'timeline' | 'camera_rolls' | 'editing' | 'team' | 'notes'>('timeline');

  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];
  const projectMedia = mediaAssets.filter(m => m.projectId === currentProject.id);

  const stageOrder = ['PRE-PRODUCTION', 'PRODUCTION', 'POST-PRODUCTION', 'FINAL ARCHIVE'];
  const currentStageIndex = stageOrder.indexOf(currentProject.stage);

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Top Project Selector Bar */}
      <div className="p-5 rounded-2xl bg-[#12151A] border border-[#1B2027] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest uppercase text-[#C5A46A] block">
            Camera & Editing Department · Active Production Suite
          </span>
          <div className="flex items-center gap-3 mt-1">
            <h1 className="text-xl font-display font-bold text-[#F3F0E9]">
              {currentProject.title}
            </h1>
            {currentProject.amharicTitle && (
              <span className="text-sm font-sans text-[#C5A46A]">
                ({currentProject.amharicTitle})
              </span>
            )}
            <span className="text-xs text-[#9299A4]">· {currentProject.artist}</span>
          </div>
        </div>

        {/* Project Switcher Dropdown */}
        <div className="flex items-center gap-3">
          <label className="text-xs text-[#9299A4] font-mono">Switch Production:</label>
          <select
            value={selectedProjectId}
            onChange={(e) => setSelectedProjectId(e.target.value)}
            className="bg-[#090A0C] text-xs font-semibold text-[#F3F0E9] px-3 py-2 rounded-lg border border-[#C5A46A]/40 focus:outline-none focus:border-[#C5A46A]"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title} ({p.artist}) — {p.stage}
              </option>
            ))}
          </select>

          <button
            onClick={() => onOpenProjectDetail(currentProject.id)}
            className="px-3.5 py-2 text-xs font-medium text-[#C5A46A] bg-[#090A0C] hover:bg-[#1B2027] border border-[#C5A46A]/30 rounded-lg transition-colors"
          >
            Full Dossier
          </button>
        </div>
      </div>

      {/* Cinematic Horizontal Production Stage Tracker */}
      <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027]">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-mono uppercase tracking-wider text-[#9299A4] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#C5A46A]" />
            Department Stage Tracker
          </span>
          <span className="text-xs font-mono text-[#C5A46A]">
            Current Stage: {currentProject.stage} ({currentProject.progress}% Overall)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {stageOrder.map((stageName, idx) => {
            const isCompleted = idx < currentStageIndex;
            const isCurrent = idx === currentStageIndex;
            return (
              <div
                key={stageName}
                className={`p-3.5 rounded-xl border transition-all ${
                  isCurrent
                    ? 'bg-[#1B2027] border-[#C5A46A] shadow-md shadow-black/40'
                    : isCompleted
                    ? 'bg-[#090A0C] border-[#1B2027] opacity-80'
                    : 'bg-[#090A0C]/40 border-[#1B2027]/40 opacity-40'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono tracking-wider font-semibold text-[#C5A46A]">
                    Phase 0{idx + 1}
                  </span>
                  {isCompleted && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  )}
                  {isCurrent && (
                    <span className="text-[9px] font-mono bg-[#C5A46A] text-[#090A0C] font-bold px-1.5 py-0.2 rounded">
                      In Flight
                    </span>
                  )}
                </div>
                <h4 className="text-xs font-bold text-[#F3F0E9] mb-1">
                  {stageName}
                </h4>
                <p className="text-[11px] text-[#9299A4] line-clamp-2">
                  {idx === 0 && 'Pending Site clearance and camera package prep.'}
                  {idx === 1 && 'Principal cinematography and dual sound sync.'}
                  {idx === 2 && 'Editorial offline/online, color grade & sound design.'}
                  {idx === 3 && 'LTO tape backup & sovereign 4K master preservation.'}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Production Workspace Tabs */}
      <div className="flex items-center gap-2 border-b border-[#1B2027] pb-2">
        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
            activeTab === 'timeline'
              ? 'bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/30'
              : 'text-[#9299A4] hover:text-[#F3F0E9]'
          }`}
        >
          Production Milestones
        </button>
        <button
          onClick={() => setActiveTab('camera_rolls')}
          className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
            activeTab === 'camera_rolls'
              ? 'bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/30'
              : 'text-[#9299A4] hover:text-[#F3F0E9]'
          }`}
        >
          Camera Rolls & Footage ({projectMedia.length})
        </button>
        <button
          onClick={() => setActiveTab('editing')}
          className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
            activeTab === 'editing'
              ? 'bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/30'
              : 'text-[#9299A4] hover:text-[#F3F0E9]'
          }`}
        >
          Editing Progress & Color Passes
        </button>
        <button
          onClick={() => setActiveTab('team')}
          className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
            activeTab === 'team'
              ? 'bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/30'
              : 'text-[#9299A4] hover:text-[#F3F0E9]'
          }`}
        >
          Crew Roster ({currentProject.departmentAssignments.length})
        </button>
        <button
          onClick={() => setActiveTab('notes')}
          className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
            activeTab === 'notes'
              ? 'bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/30'
              : 'text-[#9299A4] hover:text-[#F3F0E9]'
          }`}
        >
          Shoot Day Logs & Notes
        </button>
      </div>

      {/* Tab 1: Timeline & Milestones */}
      {activeTab === 'timeline' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-6 rounded-2xl bg-[#12151A] border border-[#1B2027] space-y-4">
            <h3 className="text-sm font-semibold text-[#F3F0E9] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C5A46A]" />
              Production Schedule & Milestones
            </h3>

            <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#1B2027]">
              {currentProject.schedule.map((item, idx) => (
                <div key={item.id} className="relative group">
                  {/* Timeline Node */}
                  <div className={`absolute -left-6 top-1 w-3.5 h-3.5 rounded-full border-2 ${
                    item.status === 'Completed'
                      ? 'bg-emerald-500 border-emerald-400'
                      : item.status === 'Current'
                      ? 'bg-[#C5A46A] border-[#D4B67D] ring-4 ring-[#C5A46A]/20'
                      : 'bg-[#12151A] border-[#1B2027]'
                  }`} />

                  <div className="p-4 rounded-xl bg-[#090A0C] border border-[#1B2027] group-hover:border-[#C5A46A]/30 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <h4 className="text-xs font-bold text-[#F3F0E9]">
                        {item.milestone}
                      </h4>
                      <span className="text-[10px] font-mono text-[#C5A46A]">
                        {item.date} · {item.location}
                      </span>
                    </div>
                    {item.notes && (
                      <p className="text-[11px] text-[#9299A4] mt-1 leading-relaxed">
                        {item.notes}
                      </p>
                    )}
                    <div className="mt-2 text-[10px] font-mono">
                      <span className={`px-2 py-0.5 rounded ${
                        item.status === 'Completed'
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : item.status === 'Current'
                          ? 'bg-[#C5A46A]/20 text-[#C5A46A]'
                          : 'bg-[#1B2027] text-[#9299A4]'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Summary Column */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027] space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#9299A4]">
                Technical Package Profile
              </h3>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-[#090A0C] border border-[#1B2027]">
                  <span className="text-[10px] font-mono text-[#9299A4] block uppercase">Camera Package</span>
                  <span className="font-semibold text-[#F3F0E9] mt-0.5 block">{currentProject.cameraPackage}</span>
                </div>

                <div className="p-3 rounded-xl bg-[#090A0C] border border-[#1B2027]">
                  <span className="text-[10px] font-mono text-[#9299A4] block uppercase">Native Resolution & Ratio</span>
                  <span className="font-mono text-[#C5A46A] mt-0.5 block">{currentProject.resolution} · {currentProject.aspectRatio}</span>
                </div>

                <div className="p-3 rounded-xl bg-[#090A0C] border border-[#1B2027]">
                  <span className="text-[10px] font-mono text-[#9299A4] block uppercase">Director / Lead Cinematographer</span>
                  <span className="text-[#F3F0E9] mt-0.5 block font-medium">Dir: {currentProject.director} · DP: {currentProject.leadCinematographer}</span>
                </div>

                <div className="p-3 rounded-xl bg-[#090A0C] border border-[#1B2027]">
                  <span className="text-[10px] font-mono text-[#9299A4] block uppercase">Target Broadcast Date</span>
                  <span className="font-mono text-[#F3F0E9] mt-0.5 block">{currentProject.targetReleaseDate}</span>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#12151A] border border-[#1B2027] flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-[#F3F0E9] block">Add New Camera Footage?</span>
                <span className="text-[11px] text-[#9299A4]">Direct DIT card dump & checksum</span>
              </div>
              <button
                onClick={onUploadMedia}
                className="px-3.5 py-1.5 text-xs font-semibold text-[#090A0C] bg-[#C5A46A] hover:bg-[#D4B67D] rounded-lg transition-colors"
              >
                Dump Card
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Camera Rolls & Footage */}
      {activeTab === 'camera_rolls' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#F3F0E9]">
              Camera Rolls for {currentProject.title} ({projectMedia.length} Ingested Assets)
            </h3>
            <button
              onClick={onUploadMedia}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[#C5A46A] bg-[#12151A] hover:bg-[#1B2027] border border-[#C5A46A]/30 rounded-lg"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Ingest Roll</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projectMedia.map((asset) => (
              <div
                key={asset.id}
                onClick={() => onSelectMedia(asset)}
                className="bg-[#12151A] rounded-2xl border border-[#1B2027] hover:border-[#C5A46A]/50 transition-all p-4 cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-36 w-full rounded-xl overflow-hidden bg-[#090A0C] mb-3">
                    <img
                      src={asset.thumbnail}
                      alt={asset.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-transparent to-transparent" />
                    <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-[10px] font-mono text-[#F3F0E9]">
                      <span className="bg-[#090A0C]/80 px-2 py-0.5 rounded border border-[#1B2027]">{asset.format}</span>
                      <span className="text-[#C5A46A]">{asset.duration || asset.fileSize}</span>
                    </div>
                  </div>

                  <h4 className="text-xs font-semibold text-[#F3F0E9] group-hover:text-[#C5A46A] transition-colors truncate">
                    {asset.name}
                  </h4>
                  <p className="text-[11px] text-[#9299A4] mt-0.5">
                    {asset.category} · {asset.resolution || 'Standard'}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#1B2027] mt-3 flex items-center justify-between text-[10px] font-mono text-[#9299A4]">
                  <span>{asset.camera || 'Cinema Unit'}</span>
                  <span className="text-emerald-400">Verified xxHash</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Editing Progress */}
      {activeTab === 'editing' && (
        <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027] space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-[#F3F0E9] flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#C5A46A]" />
              Editorial Pipeline & Grading Passes
            </h3>
            <p className="text-xs text-[#9299A4] mt-0.5">
              Live state of DaVinci Resolve timelines, proxy sync, and color grade nodes.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#090A0C] border border-[#1B2027] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#F3F0E9]">Editorial Cut v2.1 (Director Review)</span>
                  <span className="text-[10px] font-mono bg-[#C5A46A]/20 text-[#C5A46A] px-2 py-0.5 rounded">Active Review</span>
                </div>
                <p className="text-[11px] text-[#9299A4] mt-1">
                  Cut by Abel Tesfaye · Synced with 24-bit 96kHz vocal stem mixdown · Frame-locked for grading.
                </p>
              </div>
              <span className="text-xs font-mono text-[#C5A46A] shrink-0">Progress: 90%</span>
            </div>

            <div className="p-4 rounded-xl bg-[#090A0C] border border-[#1B2027] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#F3F0E9]">Color Grade Pass 01 (FNOT Tsdeik Sacred Gold Print)</span>
                  <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded">Completed</span>
                </div>
                <p className="text-[11px] text-[#9299A4] mt-1">
                  Grade by Meron Alemayehu · Highlight roll-off curve on white Netela vestments and golden processional cross · Film grain 35mm.
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-400 shrink-0">Signed Off</span>
            </div>

            <div className="p-4 rounded-xl bg-[#090A0C] border border-[#1B2027] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#F3F0E9]">Sound Design & Master Synchronization</span>
                  <span className="text-[10px] font-mono bg-[#1B2027] text-[#9299A4] px-2 py-0.5 rounded">Scheduled</span>
                </div>
                <p className="text-[11px] text-[#9299A4] mt-1">
                  Assigned to Ermias Kebede · 5.1 surround sound mixdown handoff.
                </p>
              </div>
              <span className="text-xs font-mono text-[#9299A4] shrink-0">Awaiting Picture Lock</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Team Roster */}
      {activeTab === 'team' && (
        <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027] space-y-4">
          <h3 className="text-sm font-semibold text-[#F3F0E9] flex items-center gap-2">
            <Users className="w-4 h-4 text-[#C5A46A]" />
            Assigned Team Members & Department Leads
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentProject.departmentAssignments.map((dept, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#090A0C] border border-[#1B2027] flex items-center justify-between"
              >
                <div>
                  <h4 className="text-xs font-semibold text-[#F3F0E9]">{dept.name}</h4>
                  <p className="text-[11px] text-[#C5A46A] mt-0.5">Lead: {dept.lead}</p>
                </div>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                  dept.status === 'Completed'
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : dept.status === 'In Progress'
                    ? 'bg-[#C5A46A]/20 text-[#C5A46A]'
                    : 'bg-[#1B2027] text-[#9299A4]'
                }`}>
                  {dept.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Production Notes */}
      {activeTab === 'notes' && (
        <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027] space-y-4">
          <h3 className="text-sm font-semibold text-[#F3F0E9] flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#C5A46A]" />
            Camera & Editing Department Production Notes
          </h3>

          <div className="space-y-3">
            {currentProject.notes.map((note, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#090A0C] border border-[#1B2027] flex items-start gap-3"
              >
                <span className="text-[10px] font-mono text-[#C5A46A] bg-[#C5A46A]/10 px-2 py-0.5 rounded shrink-0">
                  Log #{idx + 1}
                </span>
                <p className="text-xs text-[#F3F0E9] leading-relaxed">
                  {note}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
