
interface ShareModalTrayProps {
  isOpen: boolean;
  onClose: () => void;
  onExportImage: () => Promise<void>;
  onCopyReddit: () => void;
  onCopyLink: () => void;
  isExporting: boolean;
}

export function ShareModalTray({
  isOpen,
  onClose,
  onExportImage,
  onCopyReddit,
  onCopyLink,
  isExporting,
}: ShareModalTrayProps) {
  if (!isOpen) return null;

  const handleExport = async () => {
    navigator.vibrate?.(10);
    await onExportImage();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg bg-[#0B0F19] rounded-t-2xl border-t border-white/10 p-6 animate-slide-up">
        <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-6" />
        <h2 className="text-xl font-bold text-white mb-6">Share Your Score</h2>

        <div className="space-y-3">
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="w-full flex items-center justify-between px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg text-white font-medium transition-colors disabled:opacity-50"
          >
            <span>{isExporting ? 'Rendering HD Story Card...' : 'Download Image'}</span>
            <span>📸</span>
          </button>

          <button
            onClick={onCopyReddit}
            className="w-full flex items-center justify-between px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg text-white font-medium transition-colors"
          >
            <span>Copy Reddit Markdown</span>
            <span>📝</span>
          </button>

          <button
            onClick={onCopyLink}
            className="w-full flex items-center justify-between px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg text-white font-medium transition-colors"
          >
            <span>Copy Direct Link</span>
            <span>🔗</span>
          </button>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full py-3 text-white/60 hover:text-white transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}