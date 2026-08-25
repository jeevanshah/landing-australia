/**
 * Persona definitions for the arrival-ready application.
 * These are the four persona keys used across regulatory and app items.
 */
export const PERSONA_KEYS = ['newcomer', 'student', 'worker', 'family'] as const;

export type PersonaKey = (typeof PERSONA_KEYS)[number];

export interface Persona {
  key: PersonaKey;
  label: string;
  description: string;
}

export const PERSONAS: Persona[] = [
  {
    key: 'newcomer',
    label: 'Newcomer',
    description: 'Recently arrived in the country, navigating initial settlement.',
  },
  {
    key: 'student',
    label: 'Student',
    description: 'Enrolled in education, managing academic and personal needs.',
  },
  {
    key: 'worker',
    label: 'Worker',
    description: 'Employed or seeking employment, balancing work and life.',
  },
  {
    key: 'family',
    label: 'Family',
    description: 'Managing household and family-related responsibilities.',
  },
];

export function isPersonaKey(value: unknown): value is PersonaKey {
  return typeof value === 'string' && (PERSONA_KEYS as readonly string[]).includes(value);
}