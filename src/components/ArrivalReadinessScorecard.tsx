import { useState, useCallback } from 'react';
import { useArrivalReadiness } from '../lib/useArrivalReadiness';
import { PersonaKey } from '../personas/types';
import { ReadinessScoreBadge } from './ReadinessScoreBadge';
import { SocialScorecardCanvas } from './SocialScorecardCanvas';
import { RedditTextShareCard } from './RedditTextShareCard';
import { ShareModalTray } from './ShareModalTray';
import { SupportCalloutPill } from './SupportCalloutPill';

interface ArrivalReadinessScorecardProps {
  persona: PersonaKey;
  completedIds: string[];
  userName: string;
  destination: string;
  targetDate: string;
  categoryBreakdown: Array<{ name: string; score: number; status: string }>;
}

const SUPPORT_URL = 'https://www.buymeacoffee.com/arrivalreadiness';

export function ArrivalReadinessScorecard({
  persona,
  completedIds,
  userName,
  destination,
  targetDate,
  categoryBreakdown,
}: ArrivalReadinessScorecardProps) {
  const result = useArrivalReadiness(persona, completedIds);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [showTipToast, setShowTipToast] = useState(false);
  const [tipDismissed, setTipDismissed] = useState(false);

  const getTier = (score: number) => {
    if (score < 40) return 'critical';
    if (score < 70) return 'moderate';
    if (score < 90) return 'solid';
    return 'exceptional';
  };

  const tier = getTier(result.percentage);

  const buildShareUrl = useCallback(() => {
    const params = new URLSearchParams({
      persona,
      completed: completedIds.join(','),
    });
    return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
  }, [persona, completedIds]);

  const handleExportImage = async () => {
    setIsExporting(true);
    try {
      // Canvas export logic would go here
      await new Promise(resolve => setTimeout(resolve, 150));
      setShowTipToast(true);
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyReddit = () => {
    navigator.clipboard.writeText('Reddit markdown copied');
    setShowTipToast(true);
  };

  const handleCopyLink = () => {
    const url = buildShareUrl();
    navigator.clipboard.writeText(url);
    setShowTipToast(true);
  };

  const handleDismissTip = () => {
    setTipDismissed(true);
    localStorage.setItem('hide_tip_cta', 'true');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex flex-col items-center gap-6">
        <ReadinessScoreBadge
          score={result.percentage}
          bracketLabel={result.label}
          tier={tier}
          size="hero"
          animated
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <div className="space-y-4">
            <SocialScorecardCanvas
              userName={userName}
              destination={destination}
              targetDate={targetDate}
              overallScore={result.percentage}
              bracketLabel={result.label}
              categoryBreakdown={categoryBreakdown}
              aspectRatio="4:5"
              showWatermark
              qrCodeUrl=""
            />
          </div>

          <div className="space-y-4">
            <RedditTextShareCard
              score={result.percentage}
              bracketLabel={result.label}
              categoryBreakdown={categoryBreakdown.map(({ name, score }) => ({ name, score }))}
              shareUrl={buildShareUrl()}
              destination={destination}
            />

            <button
              onClick={() => setIsShareOpen(true)}
              className="w-full px-4 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
            >
              Share Your Score
            </button>
          </div>
        </div>

        {!tipDismissed && (
          <SupportCalloutPill
            variant="footer_inline"
            supportUrl={SUPPORT_URL}
            dismissible
            onDismiss={handleDismissTip}
          />
        )}
      </div>

      <ShareModalTray
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        onExportImage={handleExportImage}
        onCopyReddit={handleCopyReddit}
        onCopyLink={handleCopyLink}
        isExporting={isExporting}
      />

      {showTipToast && !tipDismissed && (
        <SupportCalloutPill
          variant="post_share_toast"
          supportUrl={SUPPORT_URL}
          dismissible
          onDismiss={handleDismissTip}
        />
      )}
    </div>
  );
}