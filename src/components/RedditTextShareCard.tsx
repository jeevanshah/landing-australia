import { useState } from 'react';

interface CategoryBreakdown {
  name: string;
  score: number;
}

interface RedditTextShareCardProps {
  score: number;
  bracketLabel: string;
  categoryBreakdown: CategoryBreakdown[];
  shareUrl: string;
  destination: string;
}

const EMOJI_MAP: Record<string, string> = {
  'Docs & Visa': '🛂',
  'Accommodation': '🏠',
  'Transit & Passes': '🚆',
  'Packing & Customs': '🎒',
};

export function RedditTextShareCard({
  score,
  bracketLabel,
  categoryBreakdown,
  shareUrl,
  destination,
}: RedditTextShareCardProps) {
  const [copied, setCopied] = useState(false);

  const generateMarkdown = () => {
    const lines = [
      `### 🛬 My Arrival Readiness Score: **${score}% — ${bracketLabel}**`,
      `**Destination:** ${destination} | **Target Arrival:** ${new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`,
      '',
    ];

    categoryBreakdown.forEach((category) => {
      const filled = Math.round(category.score / 10);
      const empty = 10 - filled;
      const bar = '█'.repeat(filled) + '░'.repeat(empty);
      const emoji = EMOJI_MAP[category.name] || '📋';
      lines.push(`- ${emoji} **${category.name}:** [${bar}] ${category.score}%`);
    });

    lines.push('');
    lines.push(`*Calculated with Arrival Readiness Checklist: [Check your score](${shareUrl})*`);

    return lines.join('\n');
  };

  const handleCopy = async () => {
    const markdown = generateMarkdown();
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="bg-[#0B0F19] rounded-lg p-4 border border-white/10">
      <pre className="text-sm text-white/90 whitespace-pre-wrap font-mono mb-4">
        {generateMarkdown()}
      </pre>
      <button
        onClick={handleCopy}
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          copied
            ? 'bg-green-500/20 text-green-400'
            : 'bg-white/10 text-white hover:bg-white/20'
        }`}
      >
        {copied ? '✓ Copied!' : 'Copy Markdown'}
      </button>
    </div>
  );
}