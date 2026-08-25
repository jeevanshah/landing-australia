/**
 * Build-time validation script for content fixtures.
 *
 * This script scans all JSON fixture files and fails the build if:
 * 1. Any item contains forbidden scoring fields (score, percentage, tier, bracket, etc.)
 * 2. Any item fails schema validation
 *
 * Run with: npx tsx scripts/validate-content.ts
 * Or add to package.json build script: "build": "tsc && npx tsx scripts/validate-content.ts && vite build"
 */

import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import {
  isValidRegulatoryItem,
  isValidAppItem,
  findForbiddenFields,
} from '../src/lib/contentTypes';

const FIXTURES_DIR = join(process.cwd(), 'src', 'fixtures');

interface ValidationResult {
  file: string;
  errors: string[];
}

function validateFile(filePath: string): ValidationResult {
  const errors: string[] = [];
  const fileName = filePath.split('/').pop() || filePath;

  try {
    const content = readFileSync(filePath, 'utf-8');
    const data = JSON.parse(content);

    // Handle both single items and arrays of items
    const items = Array.isArray(data) ? data : [data];

    items.forEach((item, index) => {
      const itemLabel = `${fileName}[${index}]`;

      // Check for forbidden fields first
      const forbiddenFields = findForbiddenFields(item);
      if (forbiddenFields.length > 0) {
        errors.push(
          `${itemLabel}: Contains forbidden scoring fields: ${forbiddenFields.join(', ')}. ` +
          'Category + persona tagging alone must be the scoring-inclusion signal.'
        );
      }

      // Validate schema based on item type
      if (item && typeof item === 'object') {
        const obj = item as Record<string, unknown>;

        // Determine if it's a regulatory or app item
        if ('summary' in obj && 'sourceUrl' in obj) {
          if (!isValidRegulatoryItem(item)) {
            errors.push(`${itemLabel}: Invalid regulatory item schema`);
          }
        } else if ('name' in obj && 'link' in obj) {
          if (!isValidAppItem(item)) {
            errors.push(`${itemLabel}: Invalid app item schema`);
          }
        } else {
          errors.push(`${itemLabel}: Unknown item type - must be either regulatory or app item`);
        }
      } else {
        errors.push(`${itemLabel}: Item must be an object`);
      }
    });
  } catch (error) {
    errors.push(`${fileName}: Failed to parse JSON - ${error instanceof Error ? error.message : 'Unknown error'}`);
  }

  return { file: fileName, errors };
}

function validateAllFixtures(): void {
  let hasErrors = false;

  try {
    const files = readdirSync(FIXTURES_DIR).filter(f => f.endsWith('.json'));

    if (files.length === 0) {
      console.log('No JSON fixture files found in src/fixtures/');
      return;
    }

    console.log(`Validating ${files.length} fixture file(s)...\n`);

    for (const file of files) {
      const result = validateFile(join(FIXTURES_DIR, file));

      if (result.errors.length > 0) {
        hasErrors = true;
        console.error(`❌ ${result.file}:`);
        result.errors.forEach(err => console.error(`   - ${err}`));
      } else {
        console.log(`✅ ${result.file}: Valid`);
      }
    }

    if (hasErrors) {
      console.error('\n❌ Content validation failed. Fix the errors above before building.');
      process.exit(1);
    } else {
      console.log('\n✅ All content fixtures validated successfully.');
    }
  } catch (error) {
    console.error(`Failed to read fixtures directory: ${error instanceof Error ? error.message : 'Unknown error'}`);
    process.exit(1);
  }
}

// Run validation
validateAllFixtures();