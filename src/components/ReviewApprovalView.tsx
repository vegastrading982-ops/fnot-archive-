import React, { useState } from 'react';
import { 
  Play, 
  Pause, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  MessageSquare, 
  History, 
  Send, 
  User, 
  Sliders, 
  Check, 
  RotateCcw,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { ReviewItem, ReviewStatus, ReviewComment } from '../types';

interface ReviewApprovalViewProps {
  reviewItems: ReviewItem[];
  onUpdateStatus: (reviewId: string, newStatus: ReviewStatus) => void;
  onAddComment: (reviewId: string, comment: ReviewComment) => void;
  onToggleCommentStatus: (reviewId: string, commentId: string) => void;
}

export const ReviewApprovalView: React.FC<ReviewApprovalViewProps> = ({
  reviewItems,
  onUpdateStatus,
  onAddComment,
  onToggleCommentStatus
}) => {
  const [selectedReviewId, setSelectedReviewId] = useState<string>(reviewItems[0]?.id || 'REV-001');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTimecode, setCurrentTimecode] = useState<string>('00:01:14:08');
  const [newCommentText, setNewCommentText] = useState<string>('');
  const [feedbackSuccess, setFeedbackSuccess] = useState<string | null>(null);

  const currentReview = reviewItems.find(r => r.id === selectedReviewId) || reviewItems[0];

  const handleAddCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment: ReviewComment = {
      id: `c_${Date.now()}`,
      timestamp: 'Just now',
      timecode: currentTimecode,
      author: 'Dawit Mengistu',
      role: 'Cinematographer (You)',
      avatarText: 'DM',
      text: newCommentText.trim(),
      status: 'Open'
    };

    onAddComment(currentReview.id, newComment);
    setNewCommentText('');
    setFeedbackSuccess('Comment dropped at timecode ' + currentTimecode);
    setTimeout(() => setFeedbackSuccess(null), 3000);
  };

  const getStatusColor = (status: ReviewStatus) => {
    switch (status) {
      case 'Approved': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'In Review': return 'bg-[#C5A46A]/20 text-[#C5A46A] border-[#C5A46A]/40';
      case 'Changes Requested': return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'Pending Review': return 'bg-[#1B2027] text-[#9299A4] border-[#1B2027]';
      default: return 'bg-[#1B2027] text-[#9299A4]';
    }
  };

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#1B2027]">
        <div>
          <span className="text-[10px] font-mono tracking-widest uppercase text-[#C5A46A] block">
            Camera & Editing Department · Editorial Review Suite
          </span>
          <h1 className="text-2xl font-display font-bold text-[#F3F0E9] mt-0.5">
            Review & Approval
          </h1>
          <p className="text-xs text-[#9299A4] mt-0.5">
            Frame-accurate director screening, color grade revisions, and departmental master approvals.
          </p>
        </div>

        {/* Review Target Switcher */}
        <div className="flex items-center gap-3">
          <label className="text-xs font-mono text-[#9299A4]">Review Cut:</label>
          <select
            value={selectedReviewId}
            onChange={(e) => setSelectedReviewId(e.target.value)}
            className="bg-[#12151A] text-xs font-semibold text-[#F3F0E9] px-3 py-2 rounded-lg border border-[#C5A46A]/40 focus:outline-none focus:border-[#C5A46A]"
          >
            {reviewItems.map((item) => (
              <option key={item.id} value={item.id}>
                {item.projectTitle} — {item.currentVersion} ({item.status})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Review Workspace Layout: Left Player + Right Feedback Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Player & Revision Controls */}
        <div className="lg:col-span-2 space-y-5">
          {/* Video Player Box */}
          <div className="bg-[#12151A] rounded-2xl border border-[#1B2027] overflow-hidden p-4 sm:p-5 shadow-xl">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-[#1B2027] group">
              <img
                src={currentReview.thumbnail}
                alt={currentReview.videoTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-85"
              />

              {/* Timecode HUD */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-[#F3F0E9] pointer-events-none">
                <div className="flex items-center gap-2 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded">
                  <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-red-500 animate-pulse' : 'bg-[#C5A46A]'}`} />
                  <span>{isPlaying ? 'PLAY' : 'PAUSE'}</span>
                </div>
                <div className="bg-black/70 backdrop-blur-sm px-3 py-1 rounded text-[#C5A46A] tracking-widest font-bold">
                  {currentTimecode}
                </div>
              </div>

              {/* Play overlay */}
              <div
                onClick={() => setIsPlaying(!isPlaying)}
                className="absolute inset-0 flex items-center justify-center cursor-pointer group-hover:bg-black/20 transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-[#090A0C]/85 border border-[#C5A46A]/60 text-[#C5A46A] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  {isPlaying ? (
                    <Pause className="w-7 h-7 fill-current" />
                  ) : (
                    <Play className="w-7 h-7 fill-current ml-1" />
                  )}
                </div>
              </div>

              {/* Timecode Marker Pins on Video Scrim */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono pointer-events-none">
                <span className="bg-black/70 text-[#F3F0E9] px-2 py-0.5 rounded">
                  {currentReview.resolution}
                </span>
                <span className="bg-black/70 text-[#C5A46A] px-2 py-0.5 rounded">
                  {currentReview.comments.length} Timecode Notes
                </span>
              </div>
            </div>

            {/* Video Scrubber & Transport Bar */}
            <div className="mt-4 p-3 bg-[#090A0C] rounded-xl border border-[#1B2027] space-y-2">
              <div className="relative w-full bg-[#1B2027] h-2.5 rounded-full overflow-hidden cursor-pointer">
                <div className="bg-gradient-to-r from-[#C5A46A] to-[#D4B67D] h-full w-1/3 rounded-full" />
                {/* Visual marker pins */}
                <div className="absolute left-[28%] top-0 bottom-0 w-1 bg-amber-400" title="Aster dress rim light" />
                <div className="absolute left-[62%] top-0 bottom-0 w-1 bg-[#C5A46A]" title="Anamorphic flare edge" />
                <div className="absolute left-[88%] top-0 bottom-0 w-1 bg-emerald-400" title="Audio sync" />
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-1.5 rounded-lg bg-[#12151A] text-[#F3F0E9] hover:text-[#C5A46A] border border-[#1B2027]"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <span className="font-mono text-[#F3F0E9] ml-1">
                    {currentTimecode}
                  </span>
                  <span className="text-[#9299A4] font-mono">/ {currentReview.videoDuration}</span>
                </div>

                {/* Quick Timecode Jump Buttons */}
                <div className="flex items-center gap-1 text-[10px] font-mono">
                  <button
                    onClick={() => setCurrentTimecode('00:01:14:08')}
                    className="px-2 py-0.5 rounded bg-[#12151A] text-[#C5A46A] border border-[#1B2027] hover:border-[#C5A46A]"
                  >
                    Jump 01:14
                  </button>
                  <button
                    onClick={() => setCurrentTimecode('00:02:42:18')}
                    className="px-2 py-0.5 rounded bg-[#12151A] text-[#C5A46A] border border-[#1B2027] hover:border-[#C5A46A]"
                  >
                    Jump 02:42
                  </button>
                  <button
                    onClick={() => setCurrentTimecode('00:03:55:04')}
                    className="px-2 py-0.5 rounded bg-[#12151A] text-[#C5A46A] border border-[#1B2027] hover:border-[#C5A46A]"
                  >
                    Jump 03:55
                  </button>
                </div>
              </div>
            </div>

            {/* Cut Title & Status Pill Strip */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#1B2027]">
              <div>
                <h3 className="text-sm font-semibold text-[#F3F0E9]">
                  {currentReview.videoTitle}
                </h3>
                <p className="text-xs text-[#9299A4] mt-0.5">
                  Dir: {currentReview.director} · Prod: {currentReview.producer} · Editor: {currentReview.leadEditor}
                </p>
              </div>

              {/* Status Selector Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-[#9299A4]">Status:</span>
                <select
                  value={currentReview.status}
                  onChange={(e) => onUpdateStatus(currentReview.id, e.target.value as ReviewStatus)}
                  className={`text-xs font-mono font-semibold px-3 py-1.5 rounded-lg border focus:outline-none ${getStatusColor(currentReview.status)}`}
                >
                  <option value="Pending Review">Pending Review</option>
                  <option value="In Review">In Review</option>
                  <option value="Changes Requested">Changes Requested</option>
                  <option value="Approved">Approved</option>
                </select>
              </div>
            </div>
          </div>

          {/* Revision History Section */}
          <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027] space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#9299A4] flex items-center gap-2">
              <History className="w-4 h-4 text-[#C5A46A]" />
              Revision History & Timeline Passes
            </h3>

            <div className="space-y-2.5">
              {currentReview.revisions.map((rev) => (
                <div
                  key={rev.version}
                  className={`p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                    rev.version === currentReview.currentVersion
                      ? 'bg-[#1B2027] border-[#C5A46A]/50 shadow'
                      : 'bg-[#090A0C] border-[#1B2027]'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-[#C5A46A]">
                        {rev.version}
                      </span>
                      <span className="text-xs font-semibold text-[#F3F0E9]">
                        {rev.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#9299A4] mt-1">
                      {rev.notes}
                    </p>
                  </div>

                  <div className="text-right shrink-0 text-[10px] font-mono text-[#9299A4]">
                    <span>{rev.editor}</span>
                    <p className="text-[#C5A46A]">{rev.uploadDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Timecode Feedback & Approval Panel */}
        <div className="space-y-6">
          {/* Primary Action Buttons */}
          <div className="p-5 rounded-2xl bg-[#12151A] border border-[#1B2027] space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#9299A4] block">
              Departmental Sign-Off
            </span>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onUpdateStatus(currentReview.id, 'Approved')}
                className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#090A0C] bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors shadow"
              >
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Approve Cut</span>
              </button>

              <button
                onClick={() => onUpdateStatus(currentReview.id, 'Changes Requested')}
                className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-colors"
              >
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Request Revision</span>
              </button>
            </div>
          </div>

          {/* Timecoded Feedback Thread */}
          <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#F3F0E9] flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#C5A46A]" />
                Timecoded Feedback ({currentReview.comments.length})
              </h3>
              <span className="text-[10px] font-mono text-[#C5A46A]">
                Frame Accurate
              </span>
            </div>

            {feedbackSuccess && (
              <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs text-center font-mono">
                {feedbackSuccess}
              </div>
            )}

            {/* Comments List */}
            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {currentReview.comments.map((comment) => (
                <div
                  key={comment.id}
                  className="p-3.5 rounded-xl bg-[#090A0C] border border-[#1B2027] space-y-2 group hover:border-[#C5A46A]/30 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#1B2027] text-[#C5A46A] text-[10px] font-mono font-bold flex items-center justify-center border border-[#C5A46A]/30">
                        {comment.avatarText}
                      </div>
                      <span className="text-xs font-semibold text-[#F3F0E9]">{comment.author}</span>
                    </div>

                    {/* Timecode badge that seeks player */}
                    <button
                      onClick={() => setCurrentTimecode(comment.timecode)}
                      className="text-[10px] font-mono bg-[#C5A46A]/20 text-[#C5A46A] hover:bg-[#C5A46A] hover:text-[#090A0C] px-2 py-0.5 rounded transition-colors"
                      title="Seek to this timecode"
                    >
                      {comment.timecode}
                    </button>
                  </div>

                  <p className="text-xs text-[#9299A4] leading-relaxed">
                    {comment.text}
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-[#9299A4]/70 pt-1 border-t border-[#1B2027]/60">
                    <span>{comment.role} · {comment.timestamp}</span>
                    <button
                      onClick={() => onToggleCommentStatus(currentReview.id, comment.id)}
                      className={`font-mono transition-colors ${
                        comment.status === 'Resolved'
                          ? 'text-emerald-400'
                          : 'text-[#9299A4] hover:text-[#C5A46A]'
                      }`}
                    >
                      {comment.status === 'Resolved' ? '✓ Resolved' : 'Mark Resolved'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Comment Input Form */}
            <form onSubmit={handleAddCommentSubmit} className="pt-3 border-t border-[#1B2027] space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#9299A4]">
                <span>Add Note at Playhead:</span>
                <span className="text-[#C5A46A] font-bold">{currentTimecode}</span>
              </div>
              <textarea
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                placeholder="Type editorial, color grading, or camera note..."
                rows={2}
                className="w-full bg-[#090A0C] text-xs text-[#F3F0E9] placeholder-[#9299A4]/60 p-2.5 rounded-lg border border-[#1B2027] focus:outline-none focus:border-[#C5A46A] resize-none"
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-[#090A0C] bg-[#C5A46A] hover:bg-[#D4B67D] rounded-lg transition-all shadow"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Drop Note at {currentTimecode}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
