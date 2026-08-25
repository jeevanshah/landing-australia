import { PersonaKey, isPersonaKey } from '../personas/types';

/**
 * Content category types for the arrival-ready application.
 *
 * IMPORTANT DESIGN DECISIONS:
 * - Regulatory items have NO score/tier/bracket/percentage fields.
 * - App items use a SPARSE personaPriority map; omitted keys mean 'optional'.
 * - No excludedPersonas field exists on app items.
 * - Category + persona tagging alone is the scoring-inclusion signal.
 */

// ===== Regulatory Items =====

export interface RegulatoryItem {
  /** Unique identifier for the regulatory item */
  id: string;
  /** Title of the regulatory item */
  title: string;
  /** Brief summary of the regulatory item */
  summary: string;
  /** Array of persona keys this item applies to */
  personas: PersonaKey[];
  /** Source URL for the regulatory information */
  sourceUrl: string;
  /** Date the information was last checked (ISO format) */
  checkedOn: string;
  /** Disclaimer text for the regulatory item */
  disclaimer: string;
}

// ===== App Items =====

export type PersonaPriority = 'essential' | 'recommended' | 'optional';

/**
 * Sparse map from persona key to priority level.
 * An omitted persona key implicitly means 'optional'.
 */
export type PersonaPriorityMap = Partial<Record<PersonaKey, PersonaPriority>>;

export interface AppItem {
  /** Unique identifier for the app item */
  id: string;
  /** Name of the app */
  name: string;
  /** Description of the app */
  description: string;
  /** Link to the app */
  link: string;
  /**
   * Sparse map from persona key to priority level.
   * Omitted persona keys implicitly mean 'optional'.
   */
  personaPriority: PersonaPriorityMap;
}

// ===== Type Guards =====

export function isPersonaPriority(value: unknown): value is PersonaPriority {
  return value === 'essential' || value === 'recommended' || value === 'optional';
}

export function isRegulatoryItem(value: unknown): value is RegulatoryItem {
  if (typeof value !== 'object' || value === null) return false;
  const obj = value as Record<string, unknown>;

  return (
    typeof obj.id === 'string' &&
    typeof obj.title === 'string' &&
    typeof obj.summary === 'string' &&
    Array.isArray(obj.personas) &&
    obj.personas.every(isPersonaKey) &&
    typeof obj.sourceUrl === 'string' &&
    typeof obj.checkedOn === 'string' &&
    typeof obj.disclaimer === 'string'
  );
}

export function isAppItem(value: unknown): value is AppItem {
  if (typeof value !== 'object' || value === null) return false;
  const obj = value as Record<string, unknown>;

  if (
    typeof obj.id !== 'string' ||
    typeof obj.name !== 'string' ||
    typeof obj.description !== 'string' ||
    typeof obj.link !== 'string' ||
    typeof obj.personaPriority !== 'object' ||
    obj.personaPriority === null
  ) {
    return false;
  }

  const priorityMap = obj.personaPriority as Record<string, unknown>;
  return Object.entries(priorityMap).every(
    ([key, value]) => isPersonaKey(key) && isPersonaPriority(value)
  );
}

// ===== Forbidden Field Detection =====

/**
 * Fields that are explicitly forbidden in content items.
 * Category + persona tagging alone must be the scoring-inclusion signal.
 */
const FORBIDDEN_FIELDS = [
  'score',
  'scores',
  'percentage',
  'percent',
  'tier',
  'tiers',
  'bracket',
  'brackets',
  'mandatoryForReadiness',
  'isMandatory',
  'isRequired',
  'required',
  'priority',
  'priorityLevel',
  'priorityScore',
  'weight',
  'weightage',
  'points',
  'rating',
  'rank',
  'level',
  'importance',
  'importanceScore',
  'readinessScore',
  'complianceScore',
  'riskScore',
  'severity',
  'criticality',
] as const;

/**
 * Check if an object contains any forbidden scoring-related fields.
 * Returns an array of forbidden field names found (empty if none).
 */
export function findForbiddenFields(value: unknown): string[] {
  if (typeof value !== 'object' || value === null) return [];

  const found: string[] = [];
  const obj = value as Record<string, unknown>;

  for (const key of Object.keys(obj)) {
    const normalizedKey = key.toLowerCase().replace(/[^a-z]/g, '');
    if ((FORBIDDEN_FIELDS as readonly string[]).includes(key) ||
        (FORBIDDEN_FIELDS as readonly string[]).some(f => normalizedKey.includes(f.toLowerCase()))) {
      found.push(key);
    }
  }

  return found;
}

/**
 * Type guard that checks if a value is a valid regulatory item
 * AND contains no forbidden scoring fields.
 */
export function isValidRegulatoryItem(value: unknown): value is RegulatoryItem {
  return isRegulatoryItem(value) && findForbiddenFields(value).length === 0;
}

/**
 * Type guard that checks if a value is a valid app item
 * AND contains no forbidden scoring fields.
 */
export function isValidAppItem(value: unknown): value is AppItem {
  return isAppItem(value) && findForbiddenFields(value).length === 0;
}