import React, { useState } from 'react';
import { X, Plus, Film, Camera, Sparkles, CheckCircle2 } from 'lucide-react';
import { SongProject, ProjectCategory } from '../types';
import { CHOIR_SOUNDSTAGE_IMAGE, BEGENA_STUDIO_IMAGE, CHURCH_CROSS_IMAGE, VOCALIST_MONITOR_IMAGE } from '../data/mockData';

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProject: (project: SongProject) => void;
}

export const CreateProjectModal: React.FC<CreateProjectModalProps> = ({
  isOpen,
  onClose,
  onCreateProject
}) => {
  if (!isOpen) return null;

  const [title, setTitle] = useState('');
  const [amharicTitle, setAmharicTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('Saint Mary Hymns');
  const [director, setDirector] = useState('Dn. Nahom Berhanu');
  const [cameraPackage, setCameraPackage] = useState('ARRI Alexa Mini LF + Atlas Orion Anamorphic');
  const [targetReleaseDate, setTargetReleaseDate] = useState('2027-01-20');
  const [description, setDescription] = useState('');
  const [selectedImage, setSelectedImage] = useState<string>(CHOIR_SOUNDSTAGE_IMAGE);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !artist) return;

    const newProject: SongProject = {
      id: `FN-2026-0${Math.floor(100 + Math.random() * 900)}`,
      title: title.trim(),
      amharicTitle: amharicTitle.trim() || undefined,
      artist: artist.trim(),
      creator: 'Dawit Mengistu (Camera & Editing Lead)',
      coverImage: selectedImage,
      heroImage: selectedImage,
      category,
      stage: 'PRE-PRODUCTION',
      progress: 10,
      creationDate: '2026-11-09',
      lastUpdated: '2026-11-09',
      description: description.trim() || `New Ethiopian Orthodox Tewahedo Church Mezmur production for ${artist.trim()}. Registered on the Pending Site for camera allocation and spiritual review.`,
      assignedDepartments: [
        'Camera & Editing',
        'Editorial & Finishing',
        'Liturgical Audio Post',
        'Lighting & Grip'
      ],
      director: director.trim() || 'Dn. Nahom Berhanu',
      leadCinematographer: 'Dawit Mengistu',
      leadEditor: 'Abel Tesfaye',
      cameraPackage,
      aspectRatio: '2.39:1 CinemaScope',
      resolution: '4448 x 1856 (4.5K Open Gate)',
      targetReleaseDate,
      schedule: [
        {
          id: `s_${Date.now()}_1`,
          milestone: 'Pending Site Registration & Sanctuary Scout',
          date: '2026-11-15',
          location: 'Entoto St. Mary Monastery / Studio A',
          status: 'Current',
          notes: 'Camera gear reservation and candlelight lighting plot approval.'
        },
        {
          id: `s_${Date.now()}_2`,
          milestone: 'Principal Mezmur Photography',
          date: '2026-12-01',
          location: 'FNOT Tsdeik Sacred Stage',
          status: 'Upcoming'
        }
      ],
      departmentAssignments: [
        { name: 'Camera & Editing', lead: 'Dawit Mengistu', status: 'In Progress' },
        { name: 'Lighting & Grip', lead: 'Yared Tadesse', status: 'Standby' }
      ],
      notes: [
        'Registered on Pending Site awaiting camera package checkout clearance.'
      ]
    };

    onCreateProject(newProject);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-2xl bg-[#090A0C] border border-[#1B2027] rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 px-6 bg-[#12151A] border-b border-[#1B2027] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#C5A46A] uppercase block font-semibold">
              CAMERA & EDITING · MEZMUR PRODUCTION REGISTRATION
            </span>
            <h2 className="text-lg font-display font-bold text-[#F3F0E9] mt-0.5">
              Create Ethiopian Orthodox Mezmur Project
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#9299A4] hover:text-[#F3F0E9] hover:bg-[#1B2027] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[#F3F0E9] font-medium block">
                Mezmur Title (English / Latin)*
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Ney Ney Mariam, Ye Dawit Begena, Meskelu Selam Naw"
                className="w-full bg-[#12151A] text-xs text-[#F3F0E9] p-2.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[#9299A4] font-medium block">
                Amharic Mezmur Title (Optional)
              </label>
              <input
                type="text"
                value={amharicTitle}
                onChange={(e) => setAmharicTitle(e.target.value)}
                placeholder="e.g. ነይ ነይ ማርያም, የዳዊት በገና, ተዋሕዶ ሃይማኖቴ"
                className="w-full bg-[#12151A] text-xs text-[#F3F0E9] p-2.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[#F3F0E9] font-medium block">
                Zemari / Zemarit / Choir Name*
              </label>
              <input
                type="text"
                required
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder="e.g. Zemarit Martha Hailu, Zemari Yilma Hailu, Fnote Tsedik Choir"
                className="w-full bg-[#12151A] text-xs text-[#F3F0E9] p-2.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[#F3F0E9] font-medium block">
                Hymn Category (የመዝሙር አይነት)*
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                className="w-full bg-[#12151A] text-xs text-[#F3F0E9] p-2.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
              >
                <option value="Saint Mary Hymns">Saint Mary Hymns (የእመቤታችን መዝሙር)</option>
                <option value="Begena Sacred Hymns">Begena Sacred Hymns (የበገና መዝሙር)</option>
                <option value="Sunday School Choir">Sunday School Choir (የሰንበት ት/ቤት ህብረት)</option>
                <option value="Feasts & Epiphany">Feasts & Epiphany (የበዓላትና ጥምቀት)</option>
                <option value="Saint Michael & Angels">Saint Michael & Angels (የቅዱሳን መላእክት)</option>
                <option value="Lent & Repentance">Lent & Repentance (የዐቢይ ጾም/ተዘክሮ)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[#F3F0E9] font-medium block">
                Director / Deacon Lead
              </label>
              <input
                type="text"
                value={director}
                onChange={(e) => setDirector(e.target.value)}
                className="w-full bg-[#12151A] text-xs text-[#F3F0E9] p-2.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[#F3F0E9] font-medium block">
                Camera Rig & Lens Package
              </label>
              <select
                value={cameraPackage}
                onChange={(e) => setCameraPackage(e.target.value)}
                className="w-full bg-[#12151A] text-xs text-[#F3F0E9] p-2.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A]"
              >
                <option value="ARRI Alexa Mini LF + Atlas Orion Anamorphic">ARRI Alexa Mini LF + Atlas Orion Anamorphic 2x</option>
                <option value="RED V-Raptor 8K VV + Canon K35 Vintage Primes">RED V-Raptor 8K VV + Canon K35 Vintage Primes</option>
                <option value="ARRI Alexa 35 + Cooke S4/i Prime Set">ARRI Alexa 35 + Cooke S4/i Prime Set</option>
                <option value="Sony FX9 Full Frame + Zeiss Supreme Primes">Sony FX9 Full Frame + Zeiss Supreme Primes</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[#F3F0E9] font-medium block">
              Mezmur Concept & Spiritual Direction
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Describe the spiritual visual concept, Ethiopian Orthodox church iconography, Netela and Kebero placement, and monastery shoot locations..."
              className="w-full bg-[#12151A] text-xs text-[#F3F0E9] placeholder-[#9299A4]/60 p-2.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A] resize-none"
            />
          </div>

          {/* Visual Concept Cover Picker */}
          <div className="space-y-2 pt-2 border-t border-[#1B2027]">
            <label className="text-[11px] font-mono text-[#9299A4] block uppercase">
              Select Visual Concept Artwork:
            </label>
            <div className="grid grid-cols-4 gap-3">
              {[
                { img: CHOIR_SOUNDSTAGE_IMAGE, label: 'Sunday School Choir' },
                { img: BEGENA_STUDIO_IMAGE, label: 'David Begena Harp' },
                { img: CHURCH_CROSS_IMAGE, label: 'Lalibela Golden Cross' },
                { img: VOCALIST_MONITOR_IMAGE, label: 'Sanctuary Monitor' }
              ].map((opt, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedImage(opt.img)}
                  className={`relative rounded-xl overflow-hidden cursor-pointer border-2 transition-all aspect-video ${
                    selectedImage === opt.img ? 'border-[#C5A46A] ring-2 ring-[#C5A46A]/20' : 'border-[#1B2027] opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={opt.img} alt={opt.label} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  <span className="absolute bottom-1 left-1 bg-black/80 text-[9px] text-[#F3F0E9] px-1 rounded truncate">
                    {opt.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#12151A] border border-[#C5A46A]/30 flex items-center justify-between text-xs">
            <span className="text-[#9299A4]">Initial Stage Gate:</span>
            <span className="font-mono text-[#C5A46A] font-semibold">PRE-PRODUCTION (Pending Site)</span>
          </div>

          {/* Footer Action */}
          <div className="pt-4 border-t border-[#1B2027] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs text-[#9299A4] hover:text-[#F3F0E9] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2 text-xs font-semibold text-[#090A0C] bg-[#C5A46A] hover:bg-[#D4B67D] rounded-lg transition-all shadow-md"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Register Mezmur Project</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
