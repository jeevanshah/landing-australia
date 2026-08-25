import { PersonaKey } from '../personas/types';
import { RegulatoryItem } from './contentTypes';
import regulatoryItems from '../fixtures/regulatoryItems.json';

/**
 * Arrival Readiness scoring engine.
 *
 * IMPORTANT DESIGN DECISIONS:
 * - Regulatory-only scoring: Only regulatory items are considered for readiness.
 * - Pure render-time computation: Never persisted to localStorage, URL, or written back to fixtures.
 * - Universal thresholds: One shared set of thresholds used across all four personas.
 * - No scoring fields on items: Category + persona tagging alone is the scoring-inclusion signal.
 */

// ===== Universal Thresholds =====

/**
 * Universal bracket thresholds used across all four personas.
 * These are the single source of truth for mapping percentages to labels.
 */
export const READINESS_THRESHOLDS = {
  critical: { min: 0, max: 24, label: 'Critical' },
  atRisk: { min: 25, max: 49, label: 'At Risk' },
  progressing: { min: 50, max: 74, label: 'Progressing' },
  onTrack: { min: 75, max: 89, label: 'On Track' },
  ready: { min: 90, max: 100, label: 'Ready' },
} as const;

export type ReadinessBracket = keyof typeof READINESS_THRESHOLDS;

export interface ReadinessResult {
  /** Percentage from 0-100 (regulatory-only) */
  percentage: number;
  /** Bracket label from universal thresholds */
  bracket: ReadinessBracket;
  /** Human-readable label for the bracket */
  label: string;
  /** Number of completed regulatory items */
  completedCount: number;
  /** Total number of applicable regulatory items */
  totalCount: number;
}

// ===== Core Scoring Logic =====

/**
 * Get all regulatory items applicable to a given persona.
 */
export function getRegulatoryItemsForPersona(persona: PersonaKey): RegulatoryItem[] {
  return (regulatoryItems as RegulatoryItem[]).filter(item =>
    item.personas.includes(persona)
  );
}

/**
 * Map a percentage to a bracket label using universal thresholds.
 */
export function getReadinessBracket(percentage: number): ReadinessResult['bracket'] {
  if (percentage < READINESS_THRESHOLDS.critical.max) return 'critical';
  if (percentage < READINESS_THRESHOLDS.atRisk.max) return 'atRisk';
  if (percentage < READINESS_THRESHOLDS.progressing.max) return 'progressing';
  if (percentage < READINESS_THRESHOLDS.onTrack.max) return 'onTrack';
  return 'ready';
}

/**
 * Get the human-readable label for a bracket.
 */
export function getBracketLabel(bracket: ReadinessBracket): string {
  return READINESS_THRESHOLDS[bracket].label;
}

/**
 * Pure function to compute arrival readiness for a persona.
 *
 * @param persona - The active persona key
 * @param completedIds - Array of completed regulatory item IDs
 * @returns ReadinessResult with percentage, bracket, and counts
 */
export function computeArrivalReadiness(
  persona: PersonaKey,
  completedIds: string[]
): ReadinessResult {
  // Get applicable regulatory items for this persona
  const applicableItems = getRegulatoryItemsForPersona(persona);
  const totalCount = applicableItems.length;

  // Count completed items that are applicable to this persona
  const completedSet = new Set(completedIds);
  const completedCount = applicableItems.filter(item => completedSet.has(item.id)).length;

  // Calculate percentage (regulatory-only)
  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  // Map to bracket
  const bracket = getReadinessBracket(percentage);
  const label = getBracketLabel(bracket);

  return {
    percentage,
    bracket,
    label,
    completedCount,
    totalCount,
  };
}

/**
 * Check if a specific regulatory item is applicable to a persona.
 */
export function isRegulatoryItemApplicable(
  item: RegulatoryItem,
  persona: PersonaKey
): boolean {
  return item.personas.includes(persona);
}

/**
 * Get all regulatory item IDs applicable to a persona.
 */
export function getApplicableRegulatoryIds(persona: PersonaKey): string[] {
  return getRegulatoryItemsForPersona(persona).map(item => item.id);
}