# Fixtures

This directory contains content data for the application. Add JSON/TS data files here for static content used across the app.

## Content Categories

### Regulatory Items (`regulatoryItems.json`)
Items with regulatory/legal information. Each item contains:
- `id`: Unique identifier
- `title`: Title of the regulatory item
- `summary`: Brief summary
- `personas`: Array of persona keys this applies to
- `sourceUrl`: Source URL for verification
- `checkedOn`: Date last checked (ISO format)
- `disclaimer`: Legal disclaimer text

**Important**: Regulatory items must NOT contain any score, percentage, tier, bracket, or boolean flag fields.

### App Items (`appItems.json`)
Items describing applications/tools. Each item contains:
- `id`: Unique identifier
- `name`: Name of the app
- `description`: Description of the app
- `link`: Link to the app
- `personaPriority`: Sparse map from persona key to 'essential'|'recommended'|'optional'

**Important**:
- Omitted persona keys in `personaPriority` implicitly mean 'optional'
- No `excludedPersonas` field should exist
- No scoring fields (score, percentage, tier, bracket, etc.) should exist

## Validation

Run `npx tsx scripts/validate-content.ts` to validate all fixture files against the schema and check for forbidden fields.

## Content Review Status

### Items Requiring Second Human Pass Before Launch

The following items have been flagged for additional review due to sourcing/validation concerns:

#### Regulatory Items
- `reg-007` (Provincial Driver's License Regulations): Source URL points to ICBC (British Columbia only). Need to verify if this should be generalized to all provinces or if provincial-specific items are needed.
- `reg-010` (Housing and Tenant Rights): Source URL is general CMHC page. Need to verify if specific provincial tenant rights information should be linked instead.
- `reg-012` (Banking and Financial Regulations): Source URL is general FCAC page. Need to verify if specific newcomer banking resources should be linked.

#### App Items
- `app-009` (ICBC Driving): App is specific to British Columbia. Need to confirm if this should be generalized or if provincial-specific apps are needed.
- `app-012` (Provincial Education Portal): Source URL points to BC education portal. Need to verify if this should be generalized to all provinces.

### Validation Notes
- All items conform to the t2 schema as defined in `src/lib/contentTypes.ts`
- All regulatory items have real source URLs and 'checked on' dates
- All app items have real listing/review links and sparse `personaPriority` maps
- No forbidden scoring fields are present in any item
- Validation bar [a8e7caa51ff4] and reviewer [c28949aea190] questions remain open for the flagged items above