import { useState } from 'react';

interface SupportCalloutPillProps {
  variant: 'floating_pill' | 'footer_inline' | 'post_share_toast';
  supportUrl: string;
  dismissible: boolean;
  onDismiss: () => void;
}

export function SupportCalloutPill({
  variant,
  supportUrl,
  dismissible,
  onDismiss,
}: SupportCalloutPillProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    onDismiss();
  };

  const variantStyles = {
    floating_pill: 'fixed bottom-4 right-4 shadow-lg',
    footer_inline: 'mt-4',
    post_share_toast: 'fixed bottom-4 left-1/2 -translate-x-1/2 shadow-xl',
  };

  return (
    <div
      className={`flex items-center gap-3 px-4 py-2 bg-white/10 border border-white/10 rounded-full backdrop-blur-sm ${variantStyles[variant]}`}
    >
      <span className="text-sm text-white/80">
        {variant === 'post_share_toast' ? '✓ Scorecard copied! • Find this useful?' : 'Built for free by an indie maker'}
      </span>
      <a
        href={supportUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-3 py-1 bg-[#FFDD00] text-black rounded-full text-sm font-medium hover:bg-[#FFDD00]/90 transition-colors"
      >
        <span>☕</span>
        <span>Buy me a coffee</span>
      </a>
      {dismissible && (
        <button
          onClick={handleDismiss}
          className="text-white/40 hover:text-white/80 transition-colors"
          aria-label="Dismiss"
        >
          ✕
        </button>
      )}
    </div>
  );
}