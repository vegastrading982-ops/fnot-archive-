import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Film, 
  Calendar, 
  Camera, 
  Layers, 
  Clock, 
  FolderGit2, 
  Users, 
  CheckCircle2, 
  FileText, 
  Play, 
  Download, 
  Eye, 
  Sparkles,
  History,
  Sliders
} from 'lucide-react';
import { SongProject, MediaAsset, ActivityLog } from '../types';

interface ProjectDetailViewProps {
  project: SongProject;
  mediaAssets: MediaAsset[];
  activityLogs: ActivityLog[];
  onBack: () => void;
  onSelectMedia: (asset: MediaAsset) => void;
  onOpenReview: (projectId: string) => void;
  onUploadMedia: () => void;
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
  mediaAssets,
  activityLogs,
  onBack,
  onSelectMedia,
  onOpenReview,
  onUploadMedia
}) => {
  const [activeTab, setActiveTab] = useState<'media' | 'schedule' | 'departments' | 'notes' | 'history'>('media');

  const projectMedia = mediaAssets.filter(m => m.projectId === project.id);
  const projectLogs = activityLogs.filter(l => l.target.includes(project.title) || l.target.includes(project.id));

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Back Button & Top Navigation */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-semibold text-[#9299A4] hover:text-[#C5A46A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects Overview</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={onUploadMedia}
            className="px-3.5 py-1.5 text-xs font-medium text-[#F3F0E9] bg-[#12151A] hover:bg-[#1B2027] border border-[#C5A46A]/30 rounded-lg transition-colors"
          >
            Upload Media for this Mezmur
          </button>
          <button
            onClick={() => onOpenReview(project.id)}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-[#090A0C] bg-[#C5A46A] hover:bg-[#D4B67D] rounded-lg transition-colors shadow"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Open in Review Suite</span>
          </button>
        </div>
      </div>

      {/* Cinematic Hero Dossier Banner */}
      <div className="rounded-2xl border border-[#1B2027] bg-[#12151A] overflow-hidden relative shadow-xl">
        <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-[#090A0C]">
          <img
            src={project.heroImage || project.coverImage}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-75"
          />
          {/* Measured Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#12151A] via-[#12151A]/70 to-[#12151A]/20" />

          {/* Top Metadata Badges */}
          <div className="absolute top-5 left-6 right-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs bg-[#090A0C]/90 text-[#C5A46A] px-2.5 py-1 rounded border border-[#C5A46A]/30">
                {project.id}
              </span>
              <span className="bg-[#090A0C]/90 text-[#F3F0E9] px-2.5 py-1 rounded text-xs">
                {project.category}
              </span>
            </div>

            <span className="font-mono text-xs bg-[#C5A46A] text-[#090A0C] font-bold px-3 py-1 rounded shadow">
              {project.stage} · {project.progress}% Complete
            </span>
          </div>

          {/* Bottom Title & Specs */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-baseline gap-3 mb-1">
              <h1 className="text-3xl lg:text-4xl font-display font-bold text-[#F3F0E9]">
                {project.title}
              </h1>
              {project.amharicTitle && (
                <span className="text-2xl font-sans text-[#C5A46A] font-medium">
                  {project.amharicTitle}
                </span>
              )}
            </div>

            <p className="text-sm text-[#F3F0E9] font-medium mb-3">
              Artist: <span className="text-[#C5A46A] font-semibold">{project.artist}</span> · Created by {project.creator}
            </p>

            <p className="text-xs text-[#9299A4] max-w-3xl leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>

        {/* Technical Camera & Master Spec Strip */}
        <div className="px-6 py-4 bg-[#090A0C] border-t border-[#1B2027] grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
          <div>
            <span className="text-[10px] text-[#9299A4] block uppercase">Camera Rig & Optics</span>
            <span className="text-[#F3F0E9] truncate block mt-0.5">{project.cameraPackage}</span>
          </div>
          <div>
            <span className="text-[10px] text-[#9299A4] block uppercase">Master Resolution</span>
            <span className="text-[#C5A46A] truncate block mt-0.5">{project.resolution} ({project.aspectRatio})</span>
          </div>
          <div>
            <span className="text-[10px] text-[#9299A4] block uppercase">Lead Cinematographer</span>
            <span className="text-[#F3F0E9] truncate block mt-0.5">{project.leadCinematographer}</span>
          </div>
          <div>
            <span className="text-[10px] text-[#9299A4] block uppercase">Target Broadcast Date</span>
            <span className="text-[#F3F0E9] truncate block mt-0.5">{project.targetReleaseDate}</span>
          </div>
        </div>
      </div>

      {/* Production Stage Indicator */}
      <div className="p-5 rounded-2xl bg-[#12151A] border border-[#1B2027]">
        <div className="flex items-center justify-between mb-3 text-xs font-mono">
          <span className="text-[#9299A4] uppercase tracking-wider">Production Lifecycle Track</span>
          <span className="text-[#C5A46A]">Stage: {project.stage}</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs font-mono">
          {['PRE-PRODUCTION', 'PRODUCTION', 'POST-PRODUCTION', 'FINAL ARCHIVE'].map((stg) => {
            const isMatch = project.stage === stg;
            return (
              <div
                key={stg}
                className={`py-2 px-3 rounded-lg border transition-all ${
                  isMatch
                    ? 'bg-[#1B2027] border-[#C5A46A] text-[#C5A46A] font-bold shadow'
                    : 'bg-[#090A0C] border-[#1B2027] text-[#9299A4]'
                }`}
              >
                {stg}
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Workspace Tabs */}
      <div className="flex items-center gap-2 border-b border-[#1B2027] pb-2">
        <button
          onClick={() => setActiveTab('media')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
            activeTab === 'media'
              ? 'bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/30'
              : 'text-[#9299A4] hover:text-[#F3F0E9]'
          }`}
        >
          <FolderGit2 className="w-3.5 h-3.5" />
          <span>Project Media & Raw Rolls ({projectMedia.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('schedule')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
            activeTab === 'schedule'
              ? 'bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/30'
              : 'text-[#9299A4] hover:text-[#F3F0E9]'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Production Schedule ({project.schedule.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('departments')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
            activeTab === 'departments'
              ? 'bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/30'
              : 'text-[#9299A4] hover:text-[#F3F0E9]'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Assigned Departments ({project.departmentAssignments.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('notes')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
            activeTab === 'notes'
              ? 'bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/30'
              : 'text-[#9299A4] hover:text-[#F3F0E9]'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Shoot Notes</span>
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
            activeTab === 'history'
              ? 'bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/30'
              : 'text-[#9299A4] hover:text-[#F3F0E9]'
          }`}
        >
          <History className="w-3.5 h-3.5" />
          <span>Activity Log</span>
        </button>
      </div>

      {/* Tab: Media Gallery */}
      {activeTab === 'media' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#F3F0E9]">
              Media Gallery & Deliverable Assets for {project.title}
            </h3>
            <button
              onClick={onUploadMedia}
              className="text-xs text-[#C5A46A] hover:underline"
            >
              + Ingest New Footage
            </button>
          </div>

          {projectMedia.length === 0 ? (
            <div className="p-8 text-center bg-[#12151A] rounded-xl border border-[#1B2027] text-xs text-[#9299A4]">
              No media currently ingested for this mezmur. Click "Upload Media" to dump camera cards.
            </div>
          ) : (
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
                      {asset.category} · {asset.resolution || 'Pro'}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#1B2027] mt-3 flex items-center justify-between text-[10px] font-mono text-[#9299A4]">
                    <span>{asset.uploadedBy.split(' ')[0]}</span>
                    <span className="text-[#C5A46A] flex items-center gap-1 group-hover:underline">
                      <Eye className="w-3 h-3" />
                      Inspect Player
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Schedule */}
      {activeTab === 'schedule' && (
        <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027] space-y-4">
          <h3 className="text-sm font-semibold text-[#F3F0E9]">
            Production Schedule & Milestone Timeline
          </h3>

          <div className="space-y-3">
            {project.schedule.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-[#090A0C] border border-[#1B2027] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#F3F0E9]">{item.milestone}</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                      item.status === 'Completed'
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : item.status === 'Current'
                        ? 'bg-[#C5A46A]/20 text-[#C5A46A]'
                        : 'bg-[#1B2027] text-[#9299A4]'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#9299A4] mt-1">
                    Location: {item.location}
                  </p>
                  {item.notes && (
                    <p className="text-[11px] text-[#C5A46A]/90 mt-1">
                      Note: {item.notes}
                    </p>
                  )}
                </div>

                <div className="text-right shrink-0 font-mono text-xs text-[#9299A4]">
                  {item.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Departments */}
      {activeTab === 'departments' && (
        <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027] space-y-4">
          <h3 className="text-sm font-semibold text-[#F3F0E9]">
            Authorized Departmental Assignments
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.departmentAssignments.map((dept, idx) => (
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

      {/* Tab: Notes */}
      {activeTab === 'notes' && (
        <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027] space-y-4">
          <h3 className="text-sm font-semibold text-[#F3F0E9]">
            Camera Department Shoot Log & Technical Directives
          </h3>

          <div className="space-y-3">
            {project.notes.map((note, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#090A0C] border border-[#1B2027] flex items-start gap-3"
              >
                <span className="text-[10px] font-mono text-[#C5A46A] bg-[#C5A46A]/10 px-2 py-0.5 rounded shrink-0">
                  Entry #{idx + 1}
                </span>
                <p className="text-xs text-[#F3F0E9] leading-relaxed">
                  {note}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: History */}
      {activeTab === 'history' && (
        <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027] space-y-4">
          <h3 className="text-sm font-semibold text-[#F3F0E9]">
            Activity History for {project.title}
          </h3>

          <div className="space-y-3">
            {activityLogs.slice(0, 4).map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-xl bg-[#090A0C] border border-[#1B2027] flex items-center justify-between text-xs"
              >
                <div>
                  <span className="font-semibold text-[#F3F0E9]">{log.action}</span>
                  <p className="text-[11px] text-[#9299A4] mt-0.5">{log.target}</p>
                </div>
                <div className="text-right font-mono text-[10px] text-[#9299A4]">
                  <span>{log.user}</span>
                  <p className="text-[#C5A46A]">{log.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
