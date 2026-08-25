import { useMemo } from 'react';
import { PersonaKey } from '../personas/types';
import { computeArrivalReadiness, ReadinessResult } from './arrivalReadiness';

/**
 * React hook for computing arrival readiness at render time.
 *
 * IMPORTANT: This is a pure render-time computation.
 * - Never persisted to localStorage, URL, or written back to fixtures.
 * - Re-computed on every render with current state.
 * - No side effects, no state management.
 */
export function useArrivalReadiness(
  persona: PersonaKey,
  completedIds: string[]
): ReadinessResult {
  return useMemo(
    () => computeArrivalReadiness(persona, completedIds),
    [persona, completedIds]
  );
}