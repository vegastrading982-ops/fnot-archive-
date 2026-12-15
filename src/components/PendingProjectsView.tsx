import React from 'react';
import { 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Camera, 
  FileText, 
  Plus, 
  ArrowRight,
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { SongProject } from '../types';

interface PendingProjectsViewProps {
  projects: SongProject[];
  onSelectProject: (projectId: string) => void;
  onCreateProjectClick: () => void;
  onApproveForProduction: (projectId: string) => void;
}

export const PendingProjectsView: React.FC<PendingProjectsViewProps> = ({
  projects,
  onSelectProject,
  onCreateProjectClick,
  onApproveForProduction
}) => {
  const pendingList = projects.filter(p => p.stage === 'PRE-PRODUCTION');

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#1B2027]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-mono tracking-widest text-[#C5A46A] uppercase font-semibold">
              PRE-PRODUCTION STAGE GATE · PENDING SITE
            </span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-display font-bold text-[#F3F0E9]">
            Pending Mezmur Projects
          </h1>
          <p className="text-xs text-[#9299A4] mt-1 max-w-2xl leading-relaxed">
            Ethiopian Orthodox Mezmur projects created and registered on the Fnote Tsedik Pending Site awaiting camera package reservations, sanctuary clearances, and spiritual review sign-offs.
          </p>
        </div>

        <button
          onClick={onCreateProjectClick}
          className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#090A0C] bg-[#C5A46A] hover:bg-[#D4B67D] rounded-lg transition-all shadow-md shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Register New Project</span>
        </button>
      </div>

      {/* Protocol Explanation Box */}
      <div className="p-5 rounded-xl bg-[#12151A] border border-[#C5A46A]/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-lg bg-[#C5A46A]/10 text-[#C5A46A] border border-[#C5A46A]/30 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xs font-semibold text-[#F3F0E9] uppercase tracking-wider font-mono">
              Pending Site Verification Protocol
            </h3>
            <p className="text-xs text-[#9299A4] mt-0.5 leading-relaxed">
              Before camera rolls begin, Camera & Editing department must confirm sensor tests, lens focal lengths, crew call sheets and storage RAID allocations.
            </p>
          </div>
        </div>

        <div className="text-xs font-mono text-[#C5A46A] bg-[#090A0C] px-3 py-1.5 rounded-lg border border-[#1B2027] shrink-0">
          {pendingList.length} Pending Pre-Productions
        </div>
      </div>

      {/* Pending Projects Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {pendingList.map((project) => (
          <div
            key={project.id}
            className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027] hover:border-[#C5A46A]/50 transition-all flex flex-col justify-between space-y-6"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-xl object-cover border border-[#1B2027] bg-[#090A0C]"
                  />
                  <div>
                    <span className="text-[10px] font-mono text-[#C5A46A] block">
                      {project.id} · Registered {project.creationDate}
                    </span>
                    <h3 className="text-lg font-display font-bold text-[#F3F0E9]">
                      {project.title}
                      {project.amharicTitle && (
                        <span className="text-sm font-sans text-[#C5A46A] ml-2">
                          ({project.amharicTitle})
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-[#9299A4]">
                      {project.artist} · <span className="text-[#F3F0E9]">{project.category}</span>
                    </p>
                  </div>
                </div>

                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C5A46A]/20 text-[#C5A46A] border border-[#C5A46A]/30">
                  Pre-Production
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-[#9299A4] leading-relaxed mt-4">
                {project.description}
              </p>

              {/* Department Readiness Checklist */}
              <div className="mt-5 pt-4 border-t border-[#1B2027] space-y-2.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#9299A4] block">
                  Department Clearances:
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded-lg bg-[#090A0C] border border-[#1B2027] flex items-center justify-between">
                    <span className="text-[#9299A4]">Camera Package:</span>
                    <span className="text-[#C5A46A] font-mono text-[11px]">Allocated</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#090A0C] border border-[#1B2027] flex items-center justify-between">
                    <span className="text-[#9299A4]">Tech Scout:</span>
                    <span className="text-emerald-400 font-mono text-[11px]">Approved</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#090A0C] border border-[#1B2027] flex items-center justify-between">
                    <span className="text-[#9299A4]">Lens Testing:</span>
                    <span className="text-[#F3F0E9] font-mono text-[11px]">In Progress</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#090A0C] border border-[#1B2027] flex items-center justify-between">
                    <span className="text-[#9299A4]">RAID Volume:</span>
                    <span className="text-emerald-400 font-mono text-[11px]">Provisioned</span>
                  </div>
                </div>
              </div>

              {/* Tech Specs */}
              <div className="mt-3 text-[11px] font-mono text-[#9299A4] bg-[#090A0C] p-3 rounded-lg border border-[#1B2027] flex items-center justify-between">
                <span>Pkg: {project.cameraPackage}</span>
                <span className="text-[#C5A46A]">{project.resolution}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-[#1B2027] flex items-center justify-between gap-3">
              <button
                onClick={() => onSelectProject(project.id)}
                className="text-xs text-[#9299A4] hover:text-[#F3F0E9] font-medium transition-colors"
              >
                Inspect Technical Dossier &rarr;
              </button>

              <button
                onClick={() => onApproveForProduction(project.id)}
                className="flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-[#090A0C] bg-[#C5A46A] hover:bg-[#D4B67D] rounded-lg transition-all shadow"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Clear for Production</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
