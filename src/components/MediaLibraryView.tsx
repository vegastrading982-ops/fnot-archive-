import React, { useState } from 'react';
import { 
  FolderGit2, 
  Grid3X3, 
  List, 
  Search, 
  Filter, 
  UploadCloud, 
  Film, 
  Camera, 
  Play, 
  Sliders, 
  FileText, 
  Image as ImageIcon,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { MediaAsset, AssetCategory, SongProject } from '../types';

interface MediaLibraryViewProps {
  mediaAssets: MediaAsset[];
  projects: SongProject[];
  onSelectMedia: (asset: MediaAsset) => void;
  onUploadMedia: () => void;
  searchQuery: string;
}

export const MediaLibraryView: React.FC<MediaLibraryViewProps> = ({
  mediaAssets,
  projects,
  onSelectMedia,
  onUploadMedia,
  searchQuery
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedProject, setSelectedProject] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories: { id: string; label: string }[] = [
    { id: 'ALL', label: 'All Media Assets' },
    { id: 'Raw camera footage', label: 'Raw Camera Footage' },
    { id: 'Edited music videos', label: 'Edited Music Videos' },
    { id: 'Color-graded videos', label: 'Color-Graded Videos' },
    { id: 'Behind-the-scenes footage', label: 'Behind-the-Scenes' },
    { id: 'Photography', label: 'Photography & Stills' },
    { id: 'Teasers and trailers', label: 'Teasers & Trailers' },
    { id: 'Final exports', label: 'Final Exports' },
    { id: 'Project source files', label: 'Project Source Files' },
    { id: 'Production documents', label: 'Production Documents' },
  ];

  const filteredAssets = mediaAssets.filter((asset) => {
    const matchesCategory = selectedCategory === 'ALL' || asset.category === selectedCategory;
    const matchesProject = selectedProject === 'ALL' || asset.projectId === selectedProject;
    const query = searchQuery.toLowerCase();
    const matchesQuery = 
      asset.name.toLowerCase().includes(query) ||
      asset.projectTitle.toLowerCase().includes(query) ||
      asset.artist.toLowerCase().includes(query) ||
      asset.format.toLowerCase().includes(query) ||
      asset.category.toLowerCase().includes(query) ||
      asset.uploadedBy.toLowerCase().includes(query);

    return matchesCategory && matchesProject && matchesQuery;
  });

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1B2027]">
        <div>
          <h1 className="text-2xl font-display font-bold text-[#F3F0E9]">
            Camera & Editing Media Library
          </h1>
          <p className="text-xs text-[#9299A4] mt-1">
            Complete digital asset management repository for raw camera rolls, color grades, BTS footage, and broadcast masters.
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
            onClick={onUploadMedia}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#090A0C] bg-[#C5A46A] hover:bg-[#D4B67D] rounded-lg transition-all shadow-md shadow-[#C5A46A]/20"
          >
            <UploadCloud className="w-4 h-4 stroke-[2.5]" />
            <span>Upload Media</span>
          </button>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          {categories.map((cat) => {
            const count = cat.id === 'ALL'
              ? mediaAssets.length
              : mediaAssets.filter(m => m.category === cat.id).length;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-[#1B2027] text-[#C5A46A] border border-[#C5A46A]/40 font-medium shadow-sm'
                    : 'bg-[#12151A] text-[#9299A4] hover:text-[#F3F0E9] border border-[#1B2027]'
                }`}
              >
                <span>{cat.label}</span>
                <span className="text-[10px] font-mono text-[#9299A4] bg-[#090A0C] px-1.5 py-0.2 rounded">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Secondary Filter: By Mezmur Project */}
        <div className="flex items-center justify-between gap-4 flex-wrap text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[#9299A4] font-mono">Filter by Mezmur Production:</span>
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="bg-[#12151A] text-xs text-[#F3F0E9] px-3 py-1.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
            >
              <option value="ALL">All Mezmur Productions ({mediaAssets.length} assets)</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} ({p.artist})
                </option>
              ))}
            </select>
          </div>

          <span className="text-xs font-mono text-[#9299A4]">
            Showing {filteredAssets.length} of {mediaAssets.length} assets
          </span>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredAssets.map((asset) => (
            <div
              key={asset.id}
              onClick={() => onSelectMedia(asset)}
              className="bg-[#12151A] rounded-2xl border border-[#1B2027] hover:border-[#C5A46A]/50 transition-all p-4 cursor-pointer group flex flex-col justify-between shadow-md shadow-black/20"
            >
              <div>
                {/* Thumbnail */}
                <div className="relative h-40 w-full rounded-xl overflow-hidden bg-[#090A0C] mb-3">
                  <img
                    src={asset.thumbnail}
                    alt={asset.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-transparent to-transparent" />
                  
                  {/* Top Overlay Badge */}
                  <div className="absolute top-2 left-2 right-2 flex justify-between items-center text-[10px] font-mono">
                    <span className="bg-[#090A0C]/90 text-[#C5A46A] px-2 py-0.5 rounded border border-[#C5A46A]/20">
                      {asset.format}
                    </span>
                    <span className="bg-[#090A0C]/90 text-[#F3F0E9] px-2 py-0.5 rounded">
                      {asset.fileSize}
                    </span>
                  </div>

                  {/* Play Action Hover Indicator */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                    <div className="w-10 h-10 rounded-full bg-[#C5A46A] text-[#090A0C] flex items-center justify-center shadow-lg">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </div>
                  </div>

                  {/* Bottom Duration or Resolution */}
                  <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-[10px] font-mono text-[#F3F0E9]">
                    <span>{asset.resolution || 'Pro Master'}</span>
                    <span className="text-[#C5A46A]">{asset.duration || asset.uploadDate}</span>
                  </div>
                </div>

                {/* Metadata details matching prompt specification */}
                <h3 className="text-xs font-semibold text-[#F3F0E9] group-hover:text-[#C5A46A] transition-colors truncate" title={asset.name}>
                  {asset.name}
                </h3>

                <div className="mt-1 space-y-0.5 text-[11px] text-[#9299A4]">
                  <p className="truncate font-medium text-[#F3F0E9]/90">
                    Mezmur: <span className="text-[#C5A46A]">{asset.projectTitle}</span> ({asset.artist})
                  </p>
                  <p className="truncate text-[10px]">
                    Category: {asset.category}
                  </p>
                </div>
              </div>

              {/* Card Footer: Uploaded by and Date */}
              <div className="pt-3 border-t border-[#1B2027] mt-3 flex items-center justify-between text-[10px] font-mono text-[#9299A4]">
                <span className="truncate max-w-[120px]">By: {asset.uploadedBy.split(' ')[0]}</span>
                <span className="text-[#C5A46A]">{asset.uploadDate}</span>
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
                <th className="py-3 px-4">Asset File</th>
                <th className="py-3 px-4">Associated Mezmur</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Format</th>
                <th className="py-3 px-4">File Size</th>
                <th className="py-3 px-4">Uploaded By</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B2027] text-xs">
              {filteredAssets.map((asset) => (
                <tr
                  key={asset.id}
                  onClick={() => onSelectMedia(asset)}
                  className="hover:bg-[#1B2027]/40 cursor-pointer transition-colors group"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={asset.thumbnail}
                        alt={asset.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover shrink-0 border border-[#1B2027]"
                      />
                      <div className="min-w-0">
                        <span className="font-semibold text-[#F3F0E9] group-hover:text-[#C5A46A] transition-colors truncate block max-w-xs">
                          {asset.name}
                        </span>
                        <span className="text-[10px] font-mono text-[#9299A4]">
                          {asset.resolution || 'Standard'}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-[#F3F0E9] font-medium block">
                      {asset.projectTitle}
                    </span>
                    <span className="text-[10px] text-[#9299A4]">
                      {asset.artist}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[#9299A4]">
                    {asset.category}
                  </td>
                  <td className="py-3 px-4 font-mono text-[#C5A46A]">
                    {asset.format}
                  </td>
                  <td className="py-3 px-4 font-mono text-[#F3F0E9]">
                    {asset.fileSize}
                  </td>
                  <td className="py-3 px-4 text-[#9299A4]">
                    {asset.uploadedBy}
                  </td>
                  <td className="py-3 px-4 font-mono text-[11px] text-[#9299A4]">
                    {asset.uploadDate}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="text-xs font-semibold text-[#C5A46A] hover:underline flex items-center justify-end gap-1">
                      <Eye className="w-3.5 h-3.5" />
                      Preview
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
