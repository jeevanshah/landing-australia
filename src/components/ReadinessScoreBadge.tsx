import React from 'react';

interface ReadinessScoreBadgeProps {
  score: number;
  bracketLabel: string;
  tier: 'critical' | 'moderate' | 'solid' | 'exceptional';
  size: 'compact' | 'standard' | 'hero';
  animated: boolean;
}

const tierColors = {
  critical: {
    accent: '#F43F5E',
    bg: 'rgba(244, 63, 94, 0.15)',
  },
  moderate: {
    accent: '#F59E0B',
    bg: 'rgba(245, 158, 11, 0.15)',
  },
  solid: {
    accent: '#38BDF8',
    bg: 'rgba(56, 189, 248, 0.15)',
  },
  exceptional: {
    accent: '#10B981',
    bg: 'rgba(16, 185, 129, 0.15)',
  },
};

const sizeStyles = {
  compact: {
    container: 'px-3 py-1.5 gap-2',
    score: 'text-xl font-bold',
    label: 'text-xs',
    dot: 'w-2 h-2',
  },
  standard: {
    container: 'px-4 py-2 gap-3',
    score: 'text-3xl font-extrabold',
    label: 'text-sm',
    dot: 'w-3 h-3',
  },
  hero: {
    container: 'px-6 py-4 gap-4',
    score: 'text-6xl font-extrabold',
    label: 'text-lg',
    dot: 'w-4 h-4',
  },
};

export function ReadinessScoreBadge({
  score,
  bracketLabel,
  tier,
  size,
  animated,
}: ReadinessScoreBadgeProps) {
  const colors = tierColors[tier];
  const styles = sizeStyles[size];
  const [displayScore, setDisplayScore] = React.useState(animated ? 0 : score);

  React.useEffect(() => {
    if (!animated) {
      setDisplayScore(score);
      return;
    }

    let startTime: number | null = null;
    const duration = 900;
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = easeOutCubic(progress);
      setDisplayScore(Math.round(easedProgress * score));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [score, animated]);

  return (
    <div
      className={`inline-flex items-center rounded-full border backdrop-blur-sm ${styles.container}`}
      style={{
        backgroundColor: colors.bg,
        borderColor: `${colors.accent}33`,
      }}
    >
      <div
        className={`rounded-full ${styles.dot}`}
        style={{ backgroundColor: colors.accent }}
      />
      <span
        className={`font-display ${styles.score}`}
        style={{ color: colors.accent }}
      >
        {displayScore}%
      </span>
      <span
        className={`font-medium ${styles.label}`}
        style={{ color: '#FFFFFF' }}
      >
        {bracketLabel}
      </span>
    </div>
  );
}