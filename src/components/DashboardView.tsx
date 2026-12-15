import React from 'react';
import { 
  Film, 
  Clock, 
  Scissors, 
  CheckCircle2, 
  Archive, 
  Plus, 
  UploadCloud, 
  ArrowRight, 
  Camera, 
  Sliders, 
  Play, 
  Disc3,
  Calendar,
  Layers,
  Sparkles
} from 'lucide-react';
import { SongProject, MediaAsset, ActivityLog } from '../types';

interface DashboardViewProps {
  projects: SongProject[];
  mediaAssets: MediaAsset[];
  activityLogs: ActivityLog[];
  onCreateProject: () => void;
  onUploadMedia: () => void;
  onSelectProject: (projectId: string) => void;
  onNavigateTab: (tab: string) => void;
  onSelectMedia: (asset: MediaAsset) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  projects,
  mediaAssets,
  activityLogs,
  onCreateProject,
  onUploadMedia,
  onSelectProject,
  onNavigateTab,
  onSelectMedia
}) => {
  const activeProjects = projects.filter(p => p.stage === 'PRODUCTION' || p.stage === 'POST-PRODUCTION');
  const pendingProjects = projects.filter(p => p.stage === 'PRE-PRODUCTION');
  const editingProjects = projects.filter(p => p.stage === 'POST-PRODUCTION');
  const archivedProjects = projects.filter(p => p.stage === 'FINAL ARCHIVE');

  const stats = [
    { label: 'Total Mezmur Projects', value: 28, subtext: 'EOTC hymn productions', icon: Film, tab: 'projects' },
    { label: 'Active Productions', value: 6, subtext: 'In shoot & studio', icon: Camera, tab: 'production', highlight: true },
    { label: 'Pending Projects', value: 5, subtext: 'Registered on Pending Site', icon: Clock, tab: 'pending' },
    { label: 'Editing Projects', value: 8, subtext: 'In DaVinci suites', icon: Scissors, tab: 'production' },
    { label: 'Completed Music Videos', value: 42, subtext: 'Ready for YouTube release', icon: CheckCircle2, tab: 'deliverables' },
    { label: 'Archived Projects', value: 86, subtext: 'Preserved in Vault & LTO', icon: Archive, tab: 'archive' },
  ];

  const featuredProject = projects.find(p => p.id === 'FN-2026-089') || projects[0];

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header Greeting Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#1B2027]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-mono tracking-widest text-[#C5A46A] uppercase font-semibold">
              FNOTE TSEDIK (ፍኖተ ጽድቅ) · CAMERA & EDITING DEPARTMENT
            </span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-display font-bold tracking-tight text-[#F3F0E9]">
            Welcome back, Dawit.
          </h1>
          <p className="text-sm text-[#9299A4] mt-1 max-w-2xl leading-relaxed">
            Your creative workspace for capturing, editing and preserving Fnote Tsedik Ethiopian Orthodox Tewahedo Church Mezmur productions.
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onUploadMedia}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#F3F0E9] bg-[#12151A] hover:bg-[#1B2027] border border-[#C5A46A]/40 hover:border-[#C5A46A] rounded-lg transition-all shadow-sm"
          >
            <UploadCloud className="w-4 h-4 text-[#C5A46A]" />
            <span>Upload Media</span>
          </button>
          <button
            onClick={onCreateProject}
            className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#090A0C] bg-[#C5A46A] hover:bg-[#D4B67D] rounded-lg transition-all shadow-md shadow-[#C5A46A]/20"
          >
            <Plus className="w-4 h-4 text-[#090A0C] stroke-[2.5]" />
            <span>Create Mezmur Project</span>
          </button>
        </div>
      </div>

      {/* 6 Statistics Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              onClick={() => onNavigateTab(stat.tab)}
              className={`p-4 rounded-xl border transition-all cursor-pointer group hover:-translate-y-0.5 ${
                stat.highlight
                  ? 'bg-gradient-to-b from-[#1B2027] to-[#12151A] border-[#C5A46A]/50 shadow-md shadow-black/40'
                  : 'bg-[#12151A] border-[#1B2027] hover:border-[#C5A46A]/30'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-[#9299A4] group-hover:text-[#F3F0E9] transition-colors leading-tight line-clamp-1">
                  {stat.label}
                </span>
                <Icon className={`w-3.5 h-3.5 shrink-0 ${stat.highlight ? 'text-[#C5A46A]' : 'text-[#9299A4]/70 group-hover:text-[#C5A46A]'}`} />
              </div>
              <div className="text-2xl font-mono font-bold tabular-nums text-[#F3F0E9]">
                {stat.value}
              </div>
              <p className="text-[10px] text-[#9299A4]/80 mt-1 truncate">
                {stat.subtext}
              </p>
            </div>
          );
        })}
      </div>

      {/* Production Lifecycle Workflow Indicator */}
      <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-sm font-semibold text-[#F3F0E9] tracking-wide uppercase font-mono flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#C5A46A]" />
              FNOT Production Lifecycle Framework
            </h2>
            <p className="text-xs text-[#9299A4] mt-0.5">
              Standard departmental pipeline from Pending Site clearance to LTO master preservation.
            </p>
          </div>
          <span className="text-[11px] font-mono text-[#C5A46A]">
            Current Focus: Post-Production
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          {/* Stage 1: PRE-PRODUCTION */}
          <div className="p-4 rounded-xl bg-[#1B2027]/40 border border-[#1B2027] hover:border-[#C5A46A]/40 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono font-bold tracking-wider text-[#C5A46A] uppercase">
                01 · PRE-PRODUCTION
              </span>
              <span className="text-[10px] font-mono text-[#9299A4]">Stage 1</span>
            </div>
            <h3 className="text-xs font-semibold text-[#F3F0E9] mb-1">Pending Site Registration</h3>
            <p className="text-[11px] text-[#9299A4] leading-relaxed">
              A song project is created and registered on the Pending Site for technical scout clearances and camera crew allocation.
            </p>
          </div>

          {/* Stage 2: PRODUCTION */}
          <div className="p-4 rounded-xl bg-[#1B2027]/40 border border-[#1B2027] hover:border-[#C5A46A]/40 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono font-bold tracking-wider text-[#C5A46A] uppercase">
                02 · PRODUCTION
              </span>
              <span className="text-[10px] font-mono text-[#9299A4]">Stage 2</span>
            </div>
            <h3 className="text-xs font-semibold text-[#F3F0E9] mb-1">Authorized Department Execution</h3>
            <p className="text-[11px] text-[#9299A4] leading-relaxed">
              The authorized departments work on their assigned responsibilities: cinematography, multi-camera shoot, dual-audio sync and DIT offload.
            </p>
          </div>

          {/* Stage 3: POST-PRODUCTION */}
          <div className="p-4 rounded-xl bg-[#1B2027] border border-[#C5A46A]/60 shadow-md shadow-black/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono font-bold tracking-wider text-[#C5A46A] uppercase">
                03 · POST-PRODUCTION
              </span>
              <span className="text-[10px] font-mono text-[#C5A46A] bg-[#C5A46A]/20 px-1.5 py-0.5 rounded">Active</span>
            </div>
            <h3 className="text-xs font-semibold text-[#F3F0E9] mb-1">Editorial & Training Access</h3>
            <p className="text-[11px] text-[#9299A4] leading-relaxed">
              Education & Training and Editorial automatically receive project access for picture editing, color grading, sound design and fine cut reviews.
            </p>
          </div>

          {/* Stage 4: FINAL ARCHIVE */}
          <div className="p-4 rounded-xl bg-[#1B2027]/40 border border-[#1B2027] hover:border-[#C5A46A]/40 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono font-bold tracking-wider text-[#C5A46A] uppercase">
                04 · FINAL ARCHIVE
              </span>
              <span className="text-[10px] font-mono text-[#9299A4]">Stage 4</span>
            </div>
            <h3 className="text-xs font-semibold text-[#F3F0E9] mb-1">Preservation & Vault Storage</h3>
            <p className="text-[11px] text-[#9299A4] leading-relaxed">
              Final music videos, raw footage, photography, artwork, metadata and related files are preserved across LTO tapes and sovereign cloud vault.
            </p>
          </div>
        </div>
      </div>

      {/* Featured Production Spotlight & Live Production Monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Featured Active Project Banner */}
        <div className="lg:col-span-2 rounded-2xl overflow-hidden border border-[#1B2027] bg-[#12151A] relative group">
          <div className="relative h-64 sm:h-72 w-full overflow-hidden">
            <img
              src={featuredProject.coverImage}
              alt={featuredProject.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-80"
            />
            {/* Contrast Scrim per Design Constitution */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#12151A] via-[#12151A]/60 to-transparent" />
            
            {/* Top Overlay Badges */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono text-[11px] bg-[#090A0C]/80 backdrop-blur-md text-[#C5A46A] px-2.5 py-1 rounded border border-[#C5A46A]/30">
                  {featuredProject.id}
                </span>
                <span className="bg-[#090A0C]/80 backdrop-blur-md text-[#F3F0E9] px-2.5 py-1 rounded text-[11px] font-medium">
                  {featuredProject.category}
                </span>
              </div>
              <span className="font-mono text-xs bg-[#C5A46A] text-[#090A0C] font-bold px-2.5 py-1 rounded shadow">
                {featuredProject.stage} · {featuredProject.progress}%
              </span>
            </div>

            {/* Bottom Content */}
            <div className="absolute bottom-4 left-6 right-6">
              <div className="flex items-baseline gap-3 mb-1">
                <h3 className="text-2xl font-display font-bold text-[#F3F0E9]">
                  {featuredProject.title}
                </h3>
                {featuredProject.amharicTitle && (
                  <span className="text-lg text-[#C5A46A] font-medium">
                    {featuredProject.amharicTitle}
                  </span>
                )}
              </div>
              <p className="text-xs text-[#F3F0E9]/90 mb-3 font-medium">
                Artist: <span className="text-[#C5A46A] font-semibold">{featuredProject.artist}</span> · Director: {featuredProject.director}
              </p>
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs text-[#9299A4] line-clamp-1 max-w-xl">
                  {featuredProject.description}
                </p>
                <button
                  onClick={() => onSelectProject(featuredProject.id)}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#090A0C] bg-[#C5A46A] hover:bg-[#D4B67D] rounded-lg transition-colors shrink-0 shadow"
                >
                  <span>Open Workspace</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Technical Specs Strip */}
          <div className="px-6 py-4 bg-[#090A0C] border-t border-[#1B2027] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
            <div>
              <span className="text-[10px] text-[#9299A4] block uppercase">Camera Package</span>
              <span className="text-[#F3F0E9] truncate block mt-0.5 font-medium">ARRI Alexa Mini LF</span>
            </div>
            <div>
              <span className="text-[10px] text-[#9299A4] block uppercase">Aspect Ratio</span>
              <span className="text-[#F3F0E9] truncate block mt-0.5">{featuredProject.aspectRatio}</span>
            </div>
            <div>
              <span className="text-[10px] text-[#9299A4] block uppercase">Lead Cinematographer</span>
              <span className="text-[#C5A46A] truncate block mt-0.5">{featuredProject.leadCinematographer}</span>
            </div>
            <div>
              <span className="text-[10px] text-[#9299A4] block uppercase">Target Release</span>
              <span className="text-[#F3F0E9] truncate block mt-0.5">{featuredProject.targetReleaseDate}</span>
            </div>
          </div>
        </div>

        {/* Right Col: Camera Fleet & Edit Suite Status */}
        <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-mono tracking-wider uppercase text-[#9299A4] flex items-center gap-2">
                <Camera className="w-4 h-4 text-[#C5A46A]" />
                Camera Fleet & Suite Allocations
              </h3>
              <span className="text-[10px] font-mono text-[#C5A46A]">3 Deployed</span>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-[#090A0C] border border-[#1B2027] flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#F3F0E9]">ARRI Alexa Mini LF Rig #1</p>
                  <p className="text-[11px] text-[#9299A4] mt-0.5">Atlas Orion Anamorphic 2x Primes</p>
                  <p className="text-[10px] font-mono text-[#C5A46A] mt-1">Assigned to: Ney Ney Mariam (Sanctuary Stage A)</p>
                </div>
                <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">
                  In Use
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#090A0C] border border-[#1B2027] flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#F3F0E9]">RED V-Raptor 8K VV Rig #2</p>
                  <p className="text-[11px] text-[#9299A4] mt-0.5">Canon K35 Vintage Primes</p>
                  <p className="text-[10px] font-mono text-[#C5A46A] mt-1">Assigned to: Ye Dawit Begena (Monastery Shoot)</p>
                </div>
                <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">
                  In Use
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#090A0C] border border-[#1B2027] flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#F3F0E9]">DaVinci Resolve Studio 19 Suite</p>
                  <p className="text-[11px] text-[#9299A4] mt-0.5">Edit Suite 01 · Reference Grade Monitor</p>
                  <p className="text-[10px] font-mono text-[#C5A46A] mt-1">Colorist: Meron Alemayehu</p>
                </div>
                <span className="text-[10px] font-mono bg-[#C5A46A]/20 text-[#C5A46A] border border-[#C5A46A]/30 px-2 py-0.5 rounded">
                  Grading
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#1B2027] mt-4 flex items-center justify-between">
            <span className="text-xs text-[#9299A4]">Next Scheduled Shoot:</span>
            <span className="text-xs font-semibold text-[#F3F0E9]">Ye Dawit Begena (Day 2 Macro)</span>
          </div>
        </div>
      </div>

      {/* Active Productions Roster */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-display font-bold text-[#F3F0E9]">
              Active Ethiopian Orthodox Mezmur Productions
            </h2>
            <p className="text-xs text-[#9299A4]">
              High-priority EOTC hymns currently in Camera and Editing workflows for Fnote Tsedik.
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('projects')}
            className="text-xs text-[#C5A46A] hover:text-[#D4B67D] flex items-center gap-1 font-medium transition-colors"
          >
            <span>View All 7 Productions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.slice(0, 3).map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project.id)}
              className="bg-[#12151A] rounded-xl border border-[#1B2027] hover:border-[#C5A46A]/50 transition-all p-5 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="text-[10px] font-mono text-[#C5A46A] block">
                      {project.id} · {project.category}
                    </span>
                    <h3 className="text-base font-semibold text-[#F3F0E9] group-hover:text-[#C5A46A] transition-colors mt-0.5">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#9299A4]">
                      {project.artist}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/20 shrink-0">
                    {project.stage}
                  </span>
                </div>

                <p className="text-xs text-[#9299A4] line-clamp-2 leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Progress Bar */}
                <div className="space-y-1.5 mb-3">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-[#9299A4]">Production Progress</span>
                    <span className="text-[#F3F0E9] font-semibold">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-[#1B2027] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-[#C5A46A] to-[#D4B67D] h-full rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-[#1B2027] flex items-center justify-between text-[11px] text-[#9299A4]">
                  <span className="truncate">Dir: {project.director}</span>
                  <span className="text-[#C5A46A] font-mono text-[10px]">Open Studio &rarr;</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Split: Recent Media Ingestion & Activity History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Media Ingestion */}
        <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#F3F0E9] flex items-center gap-2">
              <Film className="w-4 h-4 text-[#C5A46A]" />
              Latest Ingested Media Assets
            </h3>
            <button
              onClick={() => onNavigateTab('media')}
              className="text-xs text-[#C5A46A] hover:underline"
            >
              Browse Library
            </button>
          </div>

          <div className="space-y-2.5">
            {mediaAssets.slice(0, 4).map((asset) => (
              <div
                key={asset.id}
                onClick={() => onSelectMedia(asset)}
                className="p-3 rounded-xl bg-[#090A0C] border border-[#1B2027] hover:border-[#C5A46A]/40 transition-colors cursor-pointer flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-[#1B2027] bg-[#12151A]">
                    <img
                      src={asset.thumbnail}
                      alt={asset.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#F3F0E9] truncate group-hover:text-[#C5A46A] transition-colors">
                      {asset.name}
                    </p>
                    <p className="text-[10px] text-[#9299A4] truncate">
                      {asset.projectTitle} · {asset.category} · {asset.format}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[11px] font-mono text-[#F3F0E9] block font-semibold">
                    {asset.fileSize}
                  </span>
                  <span className="text-[10px] font-mono text-[#C5A46A]">
                    {asset.uploadDate}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Department Activity Feed */}
        <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#F3F0E9] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C5A46A]" />
              Live Camera & DIT Activity Feed
            </h3>
            <button
              onClick={() => onNavigateTab('activity')}
              className="text-xs text-[#C5A46A] hover:underline"
            >
              Full Audit Log
            </button>
          </div>

          <div className="space-y-3">
            {activityLogs.slice(0, 4).map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-[#090A0C] border border-[#1B2027] flex items-start justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-[#F3F0E9]">{log.action}</span>
                    <span className="text-[10px] font-mono text-[#C5A46A] bg-[#C5A46A]/10 px-1.5 py-0.2 rounded">
                      {log.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#9299A4] mt-0.5">
                    {log.target}
                  </p>
                  <p className="text-[10px] text-[#9299A4]/70 mt-1">
                    Logged by <span className="text-[#F3F0E9]">{log.user}</span> ({log.role})
                  </p>
                </div>
                <span className="text-[10px] font-mono text-[#9299A4] shrink-0">
                  {log.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
