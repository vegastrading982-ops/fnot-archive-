import React, { useState } from 'react';
import { 
  INITIAL_PROJECTS, 
  INITIAL_MEDIA_ASSETS, 
  INITIAL_REVIEW_ITEMS, 
  INITIAL_DELIVERABLES, 
  INITIAL_ACTIVITY_LOGS, 
  STORAGE_NODES 
} from './data/mockData';
import { 
  SongProject, 
  MediaAsset, 
  ReviewItem, 
  ReviewStatus, 
  ReviewComment, 
  FinalDeliverable, 
  ActivityLog, 
  StorageNode 
} from './types';

import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { ProjectsView } from './components/ProjectsView';
import { PendingProjectsView } from './components/PendingProjectsView';
import { ProductionWorkspaceView } from './components/ProductionWorkspaceView';
import { ProjectDetailView } from './components/ProjectDetailView';
import { MediaLibraryView } from './components/MediaLibraryView';
import { MediaPreviewModal } from './components/MediaPreviewModal';
import { ReviewApprovalView } from './components/ReviewApprovalView';
import { FinalDeliverablesView } from './components/FinalDeliverablesView';
import { ArchiveView } from './components/ArchiveView';
import { ActivityHistoryView } from './components/ActivityHistoryView';
import { StorageView } from './components/StorageView';
import { CreateProjectModal } from './components/CreateProjectModal';
import { UploadMediaModal } from './components/UploadMediaModal';
import { NotificationsDrawer, NotificationItem } from './components/NotificationsDrawer';
import { Menu, X } from 'lucide-react';

export default function App() {
  // Navigation & View States
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedMediaAsset, setSelectedMediaAsset] = useState<MediaAsset | null>(null);

  // Modals & Drawers
  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState<boolean>(false);
  const [isUploadMediaOpen, setIsUploadMediaOpen] = useState<boolean>(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Search Filter
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Domain Data States
  const [projects, setProjects] = useState<SongProject[]>(INITIAL_PROJECTS);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>(INITIAL_MEDIA_ASSETS);
  const [reviewItems, setReviewItems] = useState<ReviewItem[]>(INITIAL_REVIEW_ITEMS);
  const [deliverables, setDeliverables] = useState<FinalDeliverable[]>(INITIAL_DELIVERABLES);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(INITIAL_ACTIVITY_LOGS);
  const [storageNodes] = useState<StorageNode[]>(STORAGE_NODES);

  // Interactive Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif_1',
      title: 'DIT Offload & Checksum Passed',
      description: 'Ye Dawit Begena Roll A004 (68.8GB) verified with zero errors on NVMe Scratch.',
      time: '05:32',
      type: 'offload',
      read: false,
      targetTab: 'production'
    },
    {
      id: 'notif_2',
      title: 'Director Note on Ney Ney Mariam',
      description: 'Dn. Nahom Berhanu requested candle highlight roll-off curve adjustment at 00:01:14:08.',
      time: 'Yesterday 17:10',
      type: 'comment',
      read: false,
      targetTab: 'review'
    },
    {
      id: 'notif_3',
      title: 'Tewahedo Haymanote Cut Approved',
      description: 'Final 120fps Woreb master signed off by Spiritual Council for Fnote Tsedik YouTube.',
      time: 'Nov 07',
      type: 'approval',
      read: true,
      targetTab: 'deliverables'
    },
    {
      id: 'notif_4',
      title: 'Dual LTO-9 Tape Archival Complete',
      description: 'Meskelu Selam Naw preserved to tape volume LTO9-FN-084-MESKEL-A and mirror clone.',
      time: 'Nov 06',
      type: 'archive',
      read: true,
      targetTab: 'archive'
    }
  ]);

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  // Handlers
  const handleSelectTab = (tab: string) => {
    setCurrentTab(tab);
    setSelectedProjectId(null); // Return from detail view if open
    setIsMobileSidebarOpen(false);
  };

  const handleSelectProject = (projectId: string) => {
    setSelectedProjectId(projectId);
  };

  const handleCloseProjectDetail = () => {
    setSelectedProjectId(null);
  };

  const handleCreateProject = (newProject: SongProject) => {
    setProjects(prev => [newProject, ...prev]);

    // Add activity log
    const newLog: ActivityLog = {
      id: `ACT-${Date.now()}`,
      time: 'Just now',
      date: 'Today',
      user: 'Dawit Mengistu',
      role: 'Lead Cinematographer',
      action: 'Song Project Created on Pending Site',
      target: `${newProject.title} (${newProject.id})`,
      category: 'Offload',
      status: 'Success'
    };
    setActivityLogs(prev => [newLog, ...prev]);

    // Add notification
    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      title: `Project Registered: ${newProject.title}`,
      description: `Registered on Pending Site for camera gear & tech scout allocation.`,
      time: 'Just now',
      type: 'offload',
      read: false,
      targetTab: 'pending'
    };
    setNotifications(prev => [newNotif, ...prev]);

    // Switch to Pending Projects
    setCurrentTab('pending');
    setSelectedProjectId(null);
  };

  const handleUploadMediaSuccess = (newAsset: MediaAsset) => {
    setMediaAssets(prev => [newAsset, ...prev]);

    // Add activity log
    const newLog: ActivityLog = {
      id: `ACT-${Date.now()}`,
      time: 'Just now',
      date: 'Today',
      user: 'Dawit Mengistu',
      role: 'Cinematographer',
      action: 'Camera Card Dump Ingested & Verified',
      target: `${newAsset.name} (${newAsset.fileSize})`,
      category: 'Offload',
      status: 'Success'
    };
    setActivityLogs(prev => [newLog, ...prev]);

    // Add notification
    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      title: `Media Ingested: ${newAsset.name}`,
      description: `${newAsset.format} ingested for ${newAsset.projectTitle}. xxHash64 verified.`,
      time: 'Just now',
      type: 'offload',
      read: false,
      targetTab: 'media'
    };
    setNotifications(prev => [newNotif, ...prev]);

    // Open the new asset in player
    setSelectedMediaAsset(newAsset);
  };

  const handleUpdateReviewStatus = (reviewId: string, newStatus: ReviewStatus) => {
    setReviewItems(prev => prev.map(item => {
      if (item.id === reviewId) {
        return { ...item, status: newStatus };
      }
      return item;
    }));

    const targetReview = reviewItems.find(r => r.id === reviewId);
    if (targetReview) {
      const newLog: ActivityLog = {
        id: `ACT-${Date.now()}`,
        time: 'Just now',
        date: 'Today',
        user: 'Dawit Mengistu',
        role: 'Cinematographer',
        action: `Review Status Changed to ${newStatus}`,
        target: `${targetReview.videoTitle}`,
        category: 'Review',
        status: 'Success'
      };
      setActivityLogs(prev => [newLog, ...prev]);
    }
  };

  const handleAddReviewComment = (reviewId: string, comment: ReviewComment) => {
    setReviewItems(prev => prev.map(item => {
      if (item.id === reviewId) {
        return {
          ...item,
          comments: [comment, ...item.comments]
        };
      }
      return item;
    }));
  };

  const handleToggleCommentStatus = (reviewId: string, commentId: string) => {
    setReviewItems(prev => prev.map(item => {
      if (item.id === reviewId) {
        return {
          ...item,
          comments: item.comments.map(c => {
            if (c.id === commentId) {
              return {
                ...c,
                status: c.status === 'Open' ? 'Resolved' : 'Open'
              };
            }
            return c;
          })
        };
      }
      return item;
    }));
  };

  const handleApproveForProduction = (projectId: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return {
          ...p,
          stage: 'PRODUCTION',
          progress: 30,
          notes: ['Cleared from Pending Site. Authorized departments mobilized for shoot.', ...p.notes]
        };
      }
      return p;
    }));

    const p = projects.find(proj => proj.id === projectId);
    const title = p ? p.title : projectId;

    const newLog: ActivityLog = {
      id: `ACT-${Date.now()}`,
      time: 'Just now',
      date: 'Today',
      user: 'Dawit Mengistu',
      role: 'Lead Cinematographer',
      action: 'Cleared Pending Site Gate & Mobilized Production',
      target: `${title} (${projectId})`,
      category: 'Offload',
      status: 'Success'
    };
    setActivityLogs(prev => [newLog, ...prev]);

    setCurrentTab('production');
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleNotificationClick = (item: NotificationItem) => {
    setNotifications(prev => prev.map(n => n.id === item.id ? { ...n, read: true } : n));
    if (item.targetTab) {
      setCurrentTab(item.targetTab);
      setSelectedProjectId(null);
    }
    setIsNotificationsOpen(false);
  };

  // Counts for sidebar badges
  const activeProductionsCount = projects.filter(p => p.stage === 'PRODUCTION' || p.stage === 'POST-PRODUCTION').length;
  const pendingProjectsCount = projects.filter(p => p.stage === 'PRE-PRODUCTION').length;
  const reviewsCount = reviewItems.filter(r => r.status === 'In Review' || r.status === 'Pending Review').length;

  const currentProjectDetail = selectedProjectId
    ? projects.find(p => p.id === selectedProjectId)
    : null;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#090A0C] text-[#F3F0E9]">
      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/80 lg:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        >
          <div 
            className="w-72 h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Sidebar
              currentTab={currentTab}
              onSelectTab={handleSelectTab}
              activeProductionsCount={activeProductionsCount}
              pendingProjectsCount={pendingProjectsCount}
              reviewsCount={reviewsCount}
            />
          </div>
        </div>
      )}

      {/* Desktop Persistent Sidebar */}
      <div className="hidden lg:block shrink-0">
        <Sidebar
          currentTab={currentTab}
          onSelectTab={handleSelectTab}
          activeProductionsCount={activeProductionsCount}
          pendingProjectsCount={pendingProjectsCount}
          reviewsCount={reviewsCount}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden min-w-0">
        {/* Mobile Header Bar Toggle */}
        <div className="lg:hidden h-14 bg-[#090A0C] border-b border-[#1B2027] px-4 flex items-center justify-between shrink-0">
          <button
            onClick={() => setIsMobileSidebarOpen(true)}
            className="p-1.5 rounded-lg text-[#9299A4] hover:text-[#F3F0E9] hover:bg-[#12151A]"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-display font-bold text-xs tracking-wider text-[#F3F0E9]">
            FNOT-ARCHIVE · CAMERA & EDITING
          </span>
          <div className="w-5" />
        </div>

        {/* Global Desktop Header */}
        <Header
          currentTab={currentTab}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onCreateProjectClick={() => setIsCreateProjectOpen(true)}
          onUploadMediaClick={() => setIsUploadMediaOpen(true)}
          onToggleNotifications={() => setIsNotificationsOpen(prev => !prev)}
          unreadNotificationsCount={unreadNotificationsCount}
        />

        {/* Dynamic View Canvas */}
        <main className="flex-1 overflow-y-auto bg-[#090A0C]">
          {/* If a project detail is open, show ProjectDetailView */}
          {currentProjectDetail ? (
            <ProjectDetailView
              project={currentProjectDetail}
              mediaAssets={mediaAssets}
              activityLogs={activityLogs}
              onBack={handleCloseProjectDetail}
              onSelectMedia={(asset) => setSelectedMediaAsset(asset)}
              onOpenReview={(projId) => {
                setCurrentTab('review');
                setSelectedProjectId(null);
              }}
              onUploadMedia={() => setIsUploadMediaOpen(true)}
            />
          ) : (
            <>
              {currentTab === 'dashboard' && (
                <DashboardView
                  projects={projects}
                  mediaAssets={mediaAssets}
                  activityLogs={activityLogs}
                  onCreateProject={() => setIsCreateProjectOpen(true)}
                  onUploadMedia={() => setIsUploadMediaOpen(true)}
                  onSelectProject={handleSelectProject}
                  onNavigateTab={handleSelectTab}
                  onSelectMedia={(asset) => setSelectedMediaAsset(asset)}
                />
              )}

              {currentTab === 'projects' && (
                <ProjectsView
                  projects={projects}
                  onSelectProject={handleSelectProject}
                  onCreateProjectClick={() => setIsCreateProjectOpen(true)}
                  searchQuery={searchQuery}
                />
              )}

              {currentTab === 'pending' && (
                <PendingProjectsView
                  projects={projects}
                  onSelectProject={handleSelectProject}
                  onCreateProjectClick={() => setIsCreateProjectOpen(true)}
                  onApproveForProduction={handleApproveForProduction}
                />
              )}

              {currentTab === 'production' && (
                <ProductionWorkspaceView
                  projects={projects}
                  mediaAssets={mediaAssets}
                  onSelectMedia={(asset) => setSelectedMediaAsset(asset)}
                  onOpenProjectDetail={handleSelectProject}
                  onUploadMedia={() => setIsUploadMediaOpen(true)}
                />
              )}

              {currentTab === 'media' && (
                <MediaLibraryView
                  mediaAssets={mediaAssets}
                  projects={projects}
                  onSelectMedia={(asset) => setSelectedMediaAsset(asset)}
                  onUploadMedia={() => setIsUploadMediaOpen(true)}
                  searchQuery={searchQuery}
                />
              )}

              {currentTab === 'review' && (
                <ReviewApprovalView
                  reviewItems={reviewItems}
                  onUpdateStatus={handleUpdateReviewStatus}
                  onAddComment={handleAddReviewComment}
                  onToggleCommentStatus={handleToggleCommentStatus}
                />
              )}

              {currentTab === 'deliverables' && (
                <FinalDeliverablesView
                  deliverables={deliverables}
                  searchQuery={searchQuery}
                />
              )}

              {currentTab === 'archive' && (
                <ArchiveView
                  projects={projects}
                  mediaAssets={mediaAssets}
                  onSelectProject={handleSelectProject}
                  onSelectMedia={(asset) => setSelectedMediaAsset(asset)}
                  searchQuery={searchQuery}
                />
              )}

              {currentTab === 'activity' && (
                <ActivityHistoryView
                  logs={activityLogs}
                  searchQuery={searchQuery}
                />
              )}

              {currentTab === 'storage' && (
                <StorageView
                  storageNodes={storageNodes}
                />
              )}
            </>
          )}
        </main>
      </div>

      {/* Cinematic Media Preview Modal */}
      {selectedMediaAsset && (
        <MediaPreviewModal
          asset={selectedMediaAsset}
          onClose={() => setSelectedMediaAsset(null)}
          onOpenReviewSuite={(projId) => {
            setCurrentTab('review');
            setSelectedProjectId(null);
          }}
        />
      )}

      {/* Create Song Project Modal */}
      <CreateProjectModal
        isOpen={isCreateProjectOpen}
        onClose={() => setIsCreateProjectOpen(false)}
        onCreateProject={handleCreateProject}
      />

      {/* Upload Media Modal */}
      <UploadMediaModal
        isOpen={isUploadMediaOpen}
        onClose={() => setIsUploadMediaOpen(false)}
        projects={projects}
        onUploadSuccess={handleUploadMediaSuccess}
      />

      {/* Department Dispatches Drawer */}
      <NotificationsDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllAsRead={handleMarkAllNotificationsRead}
        onNotificationClick={handleNotificationClick}
      />
    </div>
  );
}
