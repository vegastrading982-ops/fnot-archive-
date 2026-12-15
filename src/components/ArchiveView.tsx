import React, { useState } from 'react';
import { 
  Archive, 
  Search, 
  Filter, 
  Calendar, 
  Disc3, 
  HardDrive, 
  ShieldCheck, 
  Eye, 
  Download,
  FolderGit2
} from 'lucide-react';
import { SongProject, MediaAsset } from '../types';

interface ArchiveViewProps {
  projects: SongProject[];
  mediaAssets: MediaAsset[];
  onSelectProject: (projectId: string) => void;
  onSelectMedia: (asset: MediaAsset) => void;
  searchQuery: string;
}

export const ArchiveView: React.FC<ArchiveViewProps> = ({
  projects,
  mediaAssets,
  onSelectProject,
  onSelectMedia,
  searchQuery
}) => {
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  // Archive mock list includes completed and archived projects
  const archivedProjects = projects.filter(p => p.stage === 'FINAL ARCHIVE' || p.progress === 100);

  const years = ['ALL', '2026', '2025', '2024', '2023'];
  const categories = [
    'ALL',
    'Saint Mary Hymns',
    'Begena Sacred Hymns',
    'Sunday School Choir',
    'Feasts & Epiphany',
    'Saint Michael & Angels',
    'Lent & Repentance'
  ];

  const filteredArchivedProjects = projects.filter((project) => {
    const projectYear = project.creationDate.split('-')[0];
    const matchesYear = selectedYear === 'ALL' || projectYear === selectedYear;
    const matchesCategory = selectedCategory === 'ALL' || project.category === selectedCategory;
    const matchesStatus = selectedStatus === 'ALL' || project.stage === selectedStatus;
    const q = searchQuery.toLowerCase();
    const matchesQuery = 
      project.title.toLowerCase().includes(q) ||
      project.artist.toLowerCase().includes(q) ||
      project.id.toLowerCase().includes(q) ||
      (project.amharicTitle && project.amharicTitle.includes(q));

    return matchesYear && matchesCategory && matchesStatus && matchesQuery;
  });

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1B2027]">
        <div>
          <span className="text-[10px] font-mono tracking-widest uppercase text-[#C5A46A] block">
            FNOT TSDEIK · HERITAGE & MASTER MUSIC ARCHIVE
          </span>
          <h1 className="text-2xl font-display font-bold text-[#F3F0E9] mt-0.5">
            Music Video Archive
          </h1>
          <p className="text-xs text-[#9299A4] mt-0.5">
            Permanent preservation repository organized by artist, production year, genre, and physical LTO tape indexing.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#12151A] border border-[#C5A46A]/30 text-xs text-[#C5A46A] font-mono">
            <ShieldCheck className="w-4 h-4 text-[#C5A46A]" />
            <span>86 Masters Ingested · Zero Bit Rot</span>
          </div>
        </div>
      </div>

      {/* Multi-Filter Bar: Year, Category, Status */}
      <div className="p-4 rounded-xl bg-[#12151A] border border-[#1B2027] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        {/* Production Year Filter */}
        <div className="space-y-1">
          <label className="text-[11px] font-mono text-[#9299A4]">Filter by Production Year:</label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="w-full bg-[#090A0C] text-xs text-[#F3F0E9] p-2 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
          >
            {years.map((y) => (
              <option key={y} value={y}>{y === 'ALL' ? 'All Production Years' : `Year ${y}`}</option>
            ))}
          </select>
        </div>

        {/* Category Filter */}
        <div className="space-y-1">
          <label className="text-[11px] font-mono text-[#9299A4]">Filter by Genre / Category:</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full bg-[#090A0C] text-xs text-[#F3F0E9] p-2 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c === 'ALL' ? 'All Music Categories' : c}</option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="space-y-1">
          <label className="text-[11px] font-mono text-[#9299A4]">Filter by Production Status:</label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full bg-[#090A0C] text-xs text-[#F3F0E9] p-2 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
          >
            <option value="ALL">All Statuses</option>
            <option value="FINAL ARCHIVE">Final Archive (Preserved)</option>
            <option value="POST-PRODUCTION">Post-Production</option>
            <option value="PRODUCTION">Production</option>
            <option value="PRE-PRODUCTION">Pre-Production</option>
          </select>
        </div>
      </div>

      {/* Archive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArchivedProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => onSelectProject(project.id)}
            className="p-5 rounded-2xl bg-[#12151A] border border-[#1B2027] hover:border-[#C5A46A]/50 transition-all cursor-pointer group flex flex-col justify-between shadow-lg space-y-4"
          >
            <div>
              <div className="relative h-44 w-full rounded-xl overflow-hidden bg-[#090A0C] mb-3">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12151A] via-[#12151A]/40 to-transparent" />

                <div className="absolute top-2.5 left-2.5 right-2.5 flex justify-between items-center text-[10px] font-mono">
                  <span className="bg-[#090A0C]/90 text-[#C5A46A] px-2 py-0.5 rounded border border-[#C5A46A]/20">
                    Vault ID: {project.id}
                  </span>
                  <span className="bg-[#090A0C]/90 text-[#F3F0E9] px-2 py-0.5 rounded">
                    {project.creationDate.split('-')[0]}
                  </span>
                </div>

                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <h3 className="text-base font-display font-bold text-[#F3F0E9] group-hover:text-[#C5A46A] transition-colors">
                    {project.title}
                    {project.amharicTitle && (
                      <span className="text-sm font-sans text-[#C5A46A] ml-2">
                        ({project.amharicTitle})
                      </span>
                    )}
                  </h3>
                  <p className="text-xs text-[#F3F0E9]/90 font-medium">
                    {project.artist}
                  </p>
                </div>
              </div>

              {/* Archive Spec Strip */}
              <div className="p-3 rounded-xl bg-[#090A0C] border border-[#1B2027] space-y-1.5 text-[11px] font-mono">
                <div className="flex justify-between">
                  <span className="text-[#9299A4]">Genre:</span>
                  <span className="text-[#F3F0E9]">{project.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9299A4]">Master Resolution:</span>
                  <span className="text-[#C5A46A]">{project.resolution}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9299A4]">Physical Tape:</span>
                  <span className="text-[#F3F0E9]">LTO9-FN-{project.id.replace('FN-2026-', '')}-A</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9299A4]">Preservation:</span>
                  <span className="text-emerald-400">Verified xxHash64</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#1B2027] flex items-center justify-between text-xs">
              <span className="text-[#9299A4]">Dir: {project.director}</span>
              <span className="text-[#C5A46A] font-semibold group-hover:underline">
                Open Archive Dossier &rarr;
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
