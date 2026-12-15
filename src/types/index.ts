export type ProductionStage = 'PRE-PRODUCTION' | 'PRODUCTION' | 'POST-PRODUCTION' | 'FINAL ARCHIVE';

export type AssetCategory = 
  | 'Raw camera footage'
  | 'Music video footage'
  | 'Behind-the-scenes footage'
  | 'Photography'
  | 'Edited music videos'
  | 'Color-graded videos'
  | 'Teasers and trailers'
  | 'Final exports'
  | 'Project source files'
  | 'Production documents';

export type ReviewStatus = 'Pending Review' | 'In Review' | 'Changes Requested' | 'Approved';

export type ProjectCategory = 
  | 'Saint Mary Hymns' 
  | 'Begena Sacred Hymns' 
  | 'Sunday School Choir' 
  | 'Feasts & Epiphany' 
  | 'Saint Michael & Angels' 
  | 'Lent & Repentance';

export interface DepartmentAssignment {
  name: string;
  lead: string;
  status: 'Ready' | 'In Progress' | 'Standby' | 'Completed';
}

export interface ProductionScheduleItem {
  id: string;
  milestone: string;
  date: string;
  location: string;
  status: 'Completed' | 'Current' | 'Upcoming';
  notes?: string;
}

export interface SongProject {
  id: string;
  title: string;
  amharicTitle?: string;
  artist: string;
  creator: string;
  coverImage: string;
  heroImage?: string;
  category: ProjectCategory;
  stage: ProductionStage;
  progress: number;
  creationDate: string;
  lastUpdated: string;
  description: string;
  assignedDepartments: string[];
  director: string;
  leadCinematographer: string;
  leadEditor: string;
  cameraPackage: string;
  aspectRatio: string;
  resolution: string;
  targetReleaseDate: string;
  schedule: ProductionScheduleItem[];
  departmentAssignments: DepartmentAssignment[];
  notes: string[];
}

export interface MediaAsset {
  id: string;
  name: string;
  category: AssetCategory;
  projectId: string;
  projectTitle: string;
  artist: string;
  thumbnail: string;
  format: string; // e.g., 'ARRIRAW', 'REDCODE RAW', 'ProRes 4444 XQ', 'MP4', 'DNG', 'WAV'
  resolution?: string;
  aspectRatio?: string;
  duration?: string;
  fileSize: string;
  uploadDate: string;
  uploadedBy: string;
  camera?: string;
  lens?: string;
  lut?: string;
  fps?: number;
  iso?: number;
  shutter?: string;
  timecodeStart?: string;
  timecodeEnd?: string;
  audioTracks?: string;
  status?: string;
  downloadUrl?: string;
}

export interface ReviewComment {
  id: string;
  timestamp: string;
  timecode: string;
  author: string;
  role: string;
  avatarText: string;
  text: string;
  status: 'Open' | 'Resolved';
}

export interface RevisionVersion {
  version: string;
  label: string;
  uploadDate: string;
  editor: string;
  notes: string;
}

export interface ReviewItem {
  id: string;
  projectId: string;
  projectTitle: string;
  artist: string;
  videoTitle: string;
  videoDuration: string;
  resolution: string;
  currentVersion: string;
  status: ReviewStatus;
  thumbnail: string;
  director: string;
  producer: string;
  leadEditor: string;
  lastUpdated: string;
  revisions: RevisionVersion[];
  comments: ReviewComment[];
}

export interface FinalDeliverable {
  id: string;
  projectId: string;
  projectTitle: string;
  artist: string;
  title: string;
  type: 'Full music video' | 'YouTube version' | 'Social media version' | 'Short teaser' | 'Behind-the-scenes' | 'Cover artwork' | 'Promotional photography';
  format: string;
  resolution: string;
  aspectRatio: string;
  duration: string;
  fileSize: string;
  completionDate: string;
  colorSpace: string;
  audioSpec: string;
  thumbnail: string;
}

export interface ActivityLog {
  id: string;
  time: string;
  date: string;
  user: string;
  role: string;
  action: string;
  target: string;
  category: 'Offload' | 'Edit' | 'Grade' | 'Review' | 'Export' | 'Archive';
  status: 'Success' | 'In Progress' | 'Notice';
}

export interface StorageNode {
  name: string;
  type: string;
  usedGB: number;
  totalGB: number;
  health: string;
  mountPoint: string;
  speed: string;
}
