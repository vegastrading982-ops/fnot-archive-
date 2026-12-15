import React, { useState } from 'react';
import { 
  Plus, 
  Grid3X3, 
  List, 
  Search, 
  Filter, 
  Calendar, 
  Camera, 
  CheckCircle2, 
  Layers, 
  ArrowUpRight 
} from 'lucide-react';
import { SongProject, ProductionStage } from '../types';

interface ProjectsViewProps {
  projects: SongProject[];
  onSelectProject: (projectId: string) => void;
  onCreateProjectClick: () => void;
  searchQuery: string;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  projects,
  onSelectProject,
  onCreateProjectClick,
  searchQuery
}) => {
  const [selectedStage, setSelectedStage] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const stages: { id: string; label: string }[] = [
    { id: 'ALL', label: 'All Projects' },
    { id: 'PRE-PRODUCTION', label: 'Pre-Production' },
    { id: 'PRODUCTION', label: 'Production' },
    { id: 'POST-PRODUCTION', label: 'Post-Production' },
    { id: 'FINAL ARCHIVE', label: 'Final Archive' },
  ];

  const filteredProjects = projects.filter((p) => {
    const matchesStage = selectedStage === 'ALL' || p.stage === selectedStage;
    const query = searchQuery.toLowerCase();
    const matchesQuery = 
      p.title.toLowerCase().includes(query) ||
      p.artist.toLowerCase().includes(query) ||
      p.id.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      (p.amharicTitle && p.amharicTitle.includes(query));
    return matchesStage && matchesQuery;
  });

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1B2027]">
        <div>
          <h1 className="text-2xl font-display font-bold text-[#F3F0E9]">
            My Mezmur Projects
          </h1>
          <p className="text-xs text-[#9299A4] mt-1">
            Active and archived Ethiopian Orthodox Mezmur productions managed by the Camera & Editing Department for Fnote Tsedik.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Mode Toggle */}
          <div className="flex items-center p-1 bg-[#12151A] rounded-lg border border-[#1B2027]">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#1B2027] text-[#C5A46A] shadow-sm'
                  : 'text-[#9299A4] hover:text-[#F3F0E9]'
              }`}
              title="Grid View"
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === 'list'
                  ? 'bg-[#1B2027] text-[#C5A46A] shadow-sm'
                  : 'text-[#9299A4] hover:text-[#F3F0E9]'
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={onCreateProjectClick}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#090A0C] bg-[#C5A46A] hover:bg-[#D4B67D] rounded-lg transition-all shadow-md shadow-[#C5A46A]/20"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Create Song Project</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-1.5 p-1 bg-[#12151A] rounded-xl border border-[#1B2027] overflow-x-auto max-w-full">
          {stages.map((stage) => {
            const count = stage.id === 'ALL' 
              ? projects.length 
              : projects.filter(p => p.stage === stage.id).length;
            const isSelected = selectedStage === stage.id;
            return (
              <button
                key={stage.id}
                onClick={() => setSelectedStage(stage.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/30 shadow-sm'
                    : 'text-[#9299A4] hover:text-[#F3F0E9]'
                }`}
              >
                <span>{stage.label}</span>
                <span className="text-[10px] font-mono text-[#9299A4] bg-[#090A0C]/50 px-1.5 py-0.2 rounded">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <span className="text-xs font-mono text-[#9299A4]">
          Showing {filteredProjects.length} of {projects.length} productions
        </span>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project.id)}
              className="bg-[#12151A] rounded-2xl border border-[#1B2027] hover:border-[#C5A46A]/50 transition-all overflow-hidden cursor-pointer group flex flex-col justify-between shadow-lg shadow-black/20"
            >
              {/* Card Image */}
              <div className="relative h-44 w-full overflow-hidden bg-[#090A0C]">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12151A] via-[#12151A]/40 to-transparent" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="text-[10px] font-mono bg-[#090A0C]/90 text-[#C5A46A] px-2 py-0.5 rounded border border-[#C5A46A]/20">
                    {project.id}
                  </span>
                  <span className="text-[10px] font-mono bg-[#090A0C]/90 text-[#F3F0E9] px-2 py-0.5 rounded">
                    {project.stage}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3">
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-lg font-display font-bold text-[#F3F0E9] group-hover:text-[#C5A46A] transition-colors">
                      {project.title}
                    </h3>
                    {project.amharicTitle && (
                      <span className="text-sm text-[#C5A46A]">
                        {project.amharicTitle}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#F3F0E9]/90 font-medium">
                    {project.artist}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-[#9299A4] mb-2">
                    <span className="text-[#C5A46A]">{project.category}</span>
                    <span>·</span>
                    <span>Dir: {project.director}</span>
                  </div>

                  <p className="text-xs text-[#9299A4] line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#1B2027]">
                  {/* Progress Indicator */}
                  <div>
                    <div className="flex justify-between text-[11px] font-mono mb-1">
                      <span className="text-[#9299A4]">Progress</span>
                      <span className="text-[#F3F0E9] font-medium">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-[#1B2027] h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-[#C5A46A] to-[#D4B67D] h-full rounded-full"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Departments Assigned */}
                  <div className="text-[11px] text-[#9299A4] flex items-center justify-between">
                    <span className="truncate">
                      {project.assignedDepartments.length} Departments Assigned
                    </span>
                    <span className="font-mono text-[#C5A46A] group-hover:translate-x-0.5 transition-transform">
                      Workspace &rarr;
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* List View */
        <div className="bg-[#12151A] rounded-2xl border border-[#1B2027] overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1B2027] bg-[#090A0C]/50 text-[11px] font-mono uppercase text-[#9299A4]">
                <th className="py-3 px-4">Mezmur / Zemari / Choir</th>
                <th className="py-3 px-4">Project ID</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Stage</th>
                <th className="py-3 px-4">Camera Package</th>
                <th className="py-3 px-4">Progress</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B2027] text-xs">
              {filteredProjects.map((project) => (
                <tr
                  key={project.id}
                  onClick={() => onSelectProject(project.id)}
                  className="hover:bg-[#1B2027]/40 cursor-pointer transition-colors group"
                >
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover shrink-0 border border-[#1B2027]"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-[#F3F0E9] group-hover:text-[#C5A46A] transition-colors">
                            {project.title}
                          </span>
                          {project.amharicTitle && (
                            <span className="text-[11px] text-[#C5A46A]">
                              ({project.amharicTitle})
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-[#9299A4]">
                          {project.artist}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#C5A46A]">
                    {project.id}
                  </td>
                  <td className="py-3.5 px-4 text-[#9299A4]">
                    {project.category}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#1B2027] text-[#F3F0E9] border border-[#1B2027]">
                      {project.stage}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-[#9299A4] max-w-[200px] truncate">
                    {project.cameraPackage}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-[#1B2027] h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-[#C5A46A] h-full rounded-full"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <span className="font-mono tabular-nums text-[11px] text-[#F3F0E9]">
                        {project.progress}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="text-xs font-semibold text-[#C5A46A] hover:underline">
                      Open &rarr;
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
