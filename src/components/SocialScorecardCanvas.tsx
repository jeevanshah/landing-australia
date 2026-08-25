import { useEffect, useRef, useState } from 'react';

interface CategoryBreakdown {
  name: string;
  score: number;
  status: string;
}

interface SocialScorecardCanvasProps {
  userName: string;
  destination: string;
  targetDate: string;
  overallScore: number;
  bracketLabel: string;
  categoryBreakdown: CategoryBreakdown[];
  aspectRatio: '9:16' | '4:5';
  showWatermark: boolean;
  qrCodeUrl: string;
}

const CANVAS_DIMENSIONS = {
  '9:16': { width: 1080, height: 1920 },
  '4:5': { width: 1080, height: 1350 },
};

const TIER_COLORS = {
  critical: { accent: '#F43F5E', bg: 'rgba(244, 63, 94, 0.15)' },
  moderate: { accent: '#F59E0B', bg: 'rgba(245, 158, 11, 0.15)' },
  solid: { accent: '#38BDF8', bg: 'rgba(56, 189, 248, 0.15)' },
  exceptional: { accent: '#10B981', bg: 'rgba(16, 185, 129, 0.15)' },
};

export function SocialScorecardCanvas({
  userName,
  destination,
  targetDate,
  overallScore,
  bracketLabel,
  categoryBreakdown,
  aspectRatio,
  showWatermark,
  qrCodeUrl,
}: SocialScorecardCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRendering, setIsRendering] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getTier = (score: number) => {
    if (score < 40) return 'critical';
    if (score < 70) return 'moderate';
    if (score < 90) return 'solid';
    return 'exceptional';
  };

  const drawCanvas = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = CANVAS_DIMENSIONS[aspectRatio];
    canvas.width = width;
    canvas.height = height;

    // Background
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#0B0F19');
    gradient.addColorStop(0.5, '#1a1f35');
    gradient.addColorStop(1, '#0B0F19');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Radial glows
    const glow1 = ctx.createRadialGradient(width * 0.2, height * 0.3, 0, width * 0.2, height * 0.3, width * 0.5);
    glow1.addColorStop(0, 'rgba(99, 102, 241, 0.15)');
    glow1.addColorStop(1, 'transparent');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, width, height);

    const glow2 = ctx.createRadialGradient(width * 0.8, height * 0.7, 0, width * 0.8, height * 0.7, width * 0.5);
    glow2.addColorStop(0, 'rgba(236, 72, 153, 0.15)');
    glow2.addColorStop(1, 'transparent');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, width, height);

    // Safe margins
    const topMargin = 180;
    const bottomMargin = 220;
    const sideMargin = 60;

    // Header
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 48px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${userName} Journey`, width / 2, topMargin - 40);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '32px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`to ${destination}`, width / 2, topMargin + 20);

    // Date badge
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 2;
    const dateBadgeWidth = 400;
    const dateBadgeHeight = 60;
    ctx.beginPath();
    ctx.roundRect(width / 2 - dateBadgeWidth / 2, topMargin + 60, dateBadgeWidth, dateBadgeHeight, 30);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`Target: ${targetDate}`, width / 2, topMargin + 100);

    // Hero Score
    const heroY = height * 0.35;
    const tier = getTier(overallScore);
    const tierColor = TIER_COLORS[tier].accent;

    // Radial progress arc
    const arcRadius = 180;
    const arcCenterX = width / 2;
    const arcCenterY = heroY;

    // Background arc
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 20;
    ctx.beginPath();
    ctx.arc(arcCenterX, arcCenterY, arcRadius, 0, Math.PI * 2);
    ctx.stroke();

    // Progress arc
    const progressAngle = (overallScore / 100) * Math.PI * 2;
    ctx.strokeStyle = tierColor;
    ctx.shadowColor = tierColor;
    ctx.shadowBlur = 30;
    ctx.beginPath();
    ctx.arc(arcCenterX, arcCenterY, arcRadius, -Math.PI / 2, -Math.PI / 2 + progressAngle);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Score text
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 120px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${overallScore}%`, width / 2, heroY + 40);

    // Bracket label
    ctx.fillStyle = tierColor;
    ctx.font = 'bold 40px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(bracketLabel, width / 2, heroY + 120);

    // Category breakdown
    const categoryStartY = height * 0.55;
    const categorySpacing = 80;
    const barWidth = width - sideMargin * 2;
    const barHeight = 16;

    ctx.font = '28px "Plus Jakarta Sans", sans-serif';

    categoryBreakdown.forEach((category, index) => {
      const y = categoryStartY + index * categorySpacing;

      // Category name
      ctx.fillStyle = '#94A3B8';
      ctx.textAlign = 'left';
      ctx.fillText(category.name, sideMargin, y);

      // Bar background
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.beginPath();
      ctx.roundRect(sideMargin, y + 20, barWidth, barHeight, 8);
      ctx.fill();

      // Bar progress
      const progressWidth = (category.score / 100) * barWidth;
      ctx.fillStyle = tierColor;
      ctx.beginPath();
      ctx.roundRect(sideMargin, y + 20, progressWidth, barHeight, 8);
      ctx.fill();

      // Percentage
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'right';
      ctx.fillText(`${category.score}%`, width - sideMargin, y);
    });

    // Footer
    const footerY = height - bottomMargin + 80;

    // Watermark
    if (showWatermark) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.font = '24px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('arrivalreadiness.app', width / 2, footerY);
    }

    // QR Code
    if (qrCodeUrl) {
      const qrSize = 120;
      const qrX = width - sideMargin - qrSize;
      const qrY = footerY - qrSize;

      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, qrX, qrY, qrSize, qrSize);
      };
      img.src = qrCodeUrl;
    }
  };

  useEffect(() => {
    setIsRendering(true);
    setError(null);
    try {
      drawCanvas();
    } catch (err) {
      setError('Failed to render canvas');
    } finally {
      setIsRendering(false);
    }
  }, [aspectRatio, categoryBreakdown, destination, overallScore, qrCodeUrl, targetDate, userName, bracketLabel, showWatermark]);

  return (
    <div className="relative">
      {isRendering && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
          <div className="text-white text-lg">Rendering HD Story Card...</div>
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-500/20 rounded-lg">
          <div className="text-red-400 text-lg">{error}</div>
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="w-full h-auto rounded-lg shadow-2xl"
        style={{ aspectRatio }}
      />
    </div>
  );
}