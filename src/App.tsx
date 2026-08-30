import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, FormEvent } from 'react';
import {
  AppCategory,
  CatalogueApp,
  CatalogueLocation,
  CATALOGUE_APPS,
  CATEGORIES,
  CitySlug,
  getInstallLabel,
  getLocation,
  getPlatformEntries,
  getScopeLabel,
  LOCATIONS,
  PRIORITY_LABELS,
  appMatchesLocation,
} from './data/catalogue';
import SydneyJourneyMap from './components/journey-2d/SydneyJourneyMap';
import { JOURNEY_STAGES, type JourneyStageId } from './components/journey-3d/scene-config';
import './styles.css';

const LOCATION_STORAGE_KEY = 'landing-australia-location-v1';
const INSTALLED_STORAGE_KEY = 'landing-australia-installed-v1';
const STARTER_PROGRESS_STORAGE_KEY = 'landing-australia-starter-progress-v1';

type CategoryFilter = 'All' | 'Start here' | AppCategory;
type StarterProgress = Partial<Record<CitySlug, number>>;

function loadStored<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) as T : fallback;
  } catch {
    return fallback;
  }
}

function saveStored(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The catalogue still works when storage is blocked.
  }
}

function initialLocation() {
  const routeSlug = window.location.pathname.match(/^\/apps\/([^/]+)\/?$/)?.[1];
  const storedSlug = loadStored<string | null>(LOCATION_STORAGE_KEY, null);
  return getLocation(routeSlug ?? storedSlug);
}

function readableForeground(hex: string) {
  const value = hex.replace('#', '');
  const number = Number.parseInt(value.length === 3 ? value.split('').map((part) => part + part).join('') : value, 16);
  const red = (number >> 16) & 255;
  const green = (number >> 8) & 255;
  const blue = number & 255;
  return (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255 > 0.62 ? '#0f172a' : '#ffffff';
}

function AppIcon({ app, size = 'regular' }: { app: CatalogueApp; size?: 'small' | 'regular' | 'large' }) {
  return (
    <span
      className={`app-icon app-icon-${size} ${app.icon ? 'has-artwork' : ''}`}
      style={{ '--app-colour': app.colour, '--app-foreground': readableForeground(app.colour) } as CSSProperties}
      aria-hidden="true"
    >
      {app.icon ? <img src={app.icon} alt="" decoding="async" /> : app.monogram}
    </span>
  );
}

function PlatformLinks({ app, prominent = false }: { app: CatalogueApp; prominent?: boolean }) {
  const entries = getPlatformEntries(app);
  return (
    <div className={`platform-links ${prominent ? 'is-prominent' : ''}`} aria-label={`Get ${app.name}`}>
      {entries.map((entry) => (
        <a key={entry.platform} href={entry.url} target="_blank" rel="noreferrer">
          {entry.label}<span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

function useDialog(onClose: () => void) {
  const dialogRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    document.body.classList.add('modal-open');
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), select:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('modal-open');
      previousFocus?.focus();
    };
  }, []);

  return { dialogRef, closeRef };
}

function AppDetail({ app, location, installed, onToggleInstalled, onClose }: {
  app: CatalogueApp;
  location: CatalogueLocation;
  installed: boolean;
  onToggleInstalled: () => void;
  onClose: () => void;
}) {
  const { dialogRef, closeRef } = useDialog(onClose);
  return (
    <div className="detail-backdrop" onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }}>
      <aside ref={dialogRef} className="detail-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title" aria-describedby="detail-description">
        <div className="detail-toolbar">
          <span>{getScopeLabel(app, location)} · {app.category}</span>
          <button ref={closeRef} onClick={onClose} aria-label="Close app details">Close ×</button>
        </div>
        <div className="detail-identity">
          <AppIcon app={app} size="large" />
          <div>
            <div className="detail-labels">
              <span className={`priority-label priority-${app.priority}`}>{PRIORITY_LABELS[app.priority]}</span>
              {app.official && <span className="official-label">Official</span>}
            </div>
            <h2 id="detail-title">{app.name}</h2>
            <p>{app.publisher}</p>
          </div>
        </div>
        <p className="detail-description" id="detail-description">{app.shortDescription}</p>
        <section className="detail-note">
          <h3>Why you need it</h3>
          <p>{app.whyYouNeedIt}</p>
        </section>
        <dl className="app-facts">
          <div><dt>Useful in</dt><dd>{getScopeLabel(app, location)}</dd></div>
          <div><dt>Install</dt><dd>{getInstallLabel(app)}</dd></div>
          <div><dt>Category</dt><dd>{app.category}</dd></div>
        </dl>
        <PlatformLinks app={app} prominent />
        <button className={`installed-control ${installed ? 'is-installed' : ''}`} onClick={onToggleInstalled} aria-pressed={installed}>
          <span aria-hidden="true">{installed ? '✓' : '+'}</span>
          {installed ? 'Already installed' : 'Mark as installed'}
        </button>
        <p className="external-note">Direct publisher links. No affiliate redirects.</p>
      </aside>
    </div>
  );
}

function StarterGuide({ location, apps, step, installedIds, onStepChange, onToggleInstalled, onClose }: {
  location: CatalogueLocation;
  apps: CatalogueApp[];
  step: number;
  installedIds: string[];
  onStepChange: (step: number) => void;
  onToggleInstalled: (id: string) => void;
  onClose: () => void;
}) {
  const { dialogRef, closeRef } = useDialog(onClose);
  const complete = step >= apps.length;
  const app = apps[Math.min(step, apps.length - 1)];
  const installedCount = apps.filter((item) => installedIds.includes(item.id)).length;

  return (
    <div className="detail-backdrop" onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }}>
      <aside ref={dialogRef} className="detail-panel starter-guide" role="dialog" aria-modal="true" aria-labelledby="starter-guide-title">
        <div className="detail-toolbar">
          <span>{location.city} starter pack</span>
          <button ref={closeRef} onClick={onClose} aria-label="Close starter pack">Close ×</button>
        </div>
        {complete ? (
          <div className="starter-complete">
            <span className="completion-mark" aria-hidden="true">✓</span>
            <p className="kicker">Pack reviewed</p>
            <h2 id="starter-guide-title">Your {location.city} starter apps are ready.</h2>
            <p>{installedCount} of {apps.length} marked as installed. You can come back whenever you need the links.</p>
            <button className="primary-action" onClick={() => onStepChange(0)}>Review the pack again</button>
          </div>
        ) : (
          <>
            <div className="guide-progress-row">
              <p>{step + 1} of {apps.length}</p>
              <p>{installedCount} installed</p>
            </div>
            <div className="guide-progress" aria-hidden="true"><span style={{ width: `${((step + 1) / apps.length) * 100}%` }} /></div>
            <div className="guide-app">
              <AppIcon app={app} size="large" />
              <div>
                <p className="guide-meta">{app.category} · {getInstallLabel(app)}</p>
                <h2 id="starter-guide-title">{app.name}</h2>
              </div>
            </div>
            <p className="guide-reason">{app.whyYouNeedIt}</p>
            <PlatformLinks app={app} prominent />
            <button
              className={`installed-control ${installedIds.includes(app.id) ? 'is-installed' : ''}`}
              onClick={() => onToggleInstalled(app.id)}
              aria-pressed={installedIds.includes(app.id)}
            >
              <span aria-hidden="true">{installedIds.includes(app.id) ? '✓' : '+'}</span>
              {installedIds.includes(app.id) ? 'Already installed' : 'Mark as installed'}
            </button>
            <div className="guide-navigation">
              <button className="secondary-action" onClick={() => onStepChange(step - 1)} disabled={step === 0}>Back</button>
              <button className="primary-action" onClick={() => onStepChange(step + 1)}>{step === apps.length - 1 ? 'Finish' : 'Next'} <span aria-hidden="true">→</span></button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

function StarterPack({ location, apps, installedIds, onOpenApp, onOpenGuide }: {
  location: CatalogueLocation;
  apps: CatalogueApp[];
  installedIds: string[];
  onOpenApp: (app: CatalogueApp) => void;
  onOpenGuide: () => void;
}) {
  return (
    <section className="starter-pack" aria-labelledby="starter-pack-title">
      <header className="starter-pack-header">
        <div>
          <p className="kicker">A sensible first six</p>
          <h2 id="starter-pack-title">Your {location.city} Starter Pack</h2>
          <p>You do not need everything at once. Start with these.</p>
        </div>
        <button className="starter-pack-link" onClick={onOpenGuide}>View full starter pack <span aria-hidden="true">→</span></button>
      </header>
      <div className="starter-pack-list">
        {apps.map((app, index) => (
          <button key={app.id} className="starter-pack-item" onClick={() => onOpenApp(app)}>
            <span className="starter-number" aria-hidden="true">{index + 1}</span>
            <AppIcon app={app} size="small" />
            <span className="starter-item-copy"><strong>{app.name}</strong><small>{getInstallLabel(app)}</small></span>
            {installedIds.includes(app.id) && <span className="starter-installed" aria-label="Installed">✓</span>}
          </button>
        ))}
      </div>
    </section>
  );
}

type MainTab = 'browse' | 'journey' | 'packs';

function FirstThirtyDays({ location, apps, starterApps, installedIds, selectedStage, onStageChange, onOpenApp }: {
  location: CatalogueLocation;
  apps: CatalogueApp[];
  starterApps: CatalogueApp[];
  installedIds: string[];
  selectedStage: JourneyStageId;
  onStageChange: (stage: JourneyStageId) => void;
  onOpenApp: (app: CatalogueApp) => void;
}) {
  const journeyApps = apps.filter((app) => app.priority === 'essential' || app.priority === 'recommended');
  const stageApps = journeyApps.filter((app) => app.installStage === selectedStage);
  const completedTasks = journeyApps.filter((app) => installedIds.includes(app.id)).length;
  const progress = journeyApps.length ? completedTasks / journeyApps.length : 0;
  const remainingTasks = Math.max(0, journeyApps.length - completedTasks);
  const stageProgress = JOURNEY_STAGES.map((stage) => {
    const missions = journeyApps.filter((app) => app.installStage === stage.id);
    const complete = missions.filter((app) => installedIds.includes(app.id)).length;
    return { ...stage, missions, complete };
  });
  const completedStageIds = JOURNEY_STAGES
    .filter((stage) => {
      const tasks = journeyApps.filter((app) => app.installStage === stage.id);
      return tasks.length > 0 && tasks.every((app) => installedIds.includes(app.id));
    })
    .map((stage) => stage.id);
  const activeStage = JOURNEY_STAGES.find((stage) => stage.id === selectedStage) ?? JOURNEY_STAGES[0];
  const nextMission = stageApps.find((app) => !installedIds.includes(app.id))
    ?? journeyApps.find((app) => !installedIds.includes(app.id));
  const journeyRank = progress === 1 ? 'Settled local' : progress >= 0.66 ? 'City navigator' : progress >= 0.33 ? 'Getting oriented' : 'New arrival';
  return (
    <section className="journey-section" aria-labelledby="journey-title">
      <div className="journey-heading">
        <div>
          <p className="kicker">30-day arrival quest</p>
          <h2 id="journey-title">Your first 30 days in {location.city}</h2>
        </div>
        <p>Collect the essentials, unlock each stop, and settle in at your own pace.</p>
      </div>
      <p className="sr-only" role="status" aria-live="polite">Current journey stage: {activeStage.label}. {completedTasks} of {journeyApps.length} tasks complete.</p>
      <div className="journey-experience">
        <aside className="journey-sidebar" aria-label="Sydney journey controls">
          <div className="journey-passport">
            <div className="journey-passport-top"><p className="kicker">Arrival passport</p><span>{journeyRank}</span></div>
            <strong>{completedTasks} <span>/ {journeyApps.length} missions</span></strong>
            <div className="journey-progress-bar" role="progressbar" aria-label="Sydney journey progress" aria-valuemin={0} aria-valuemax={journeyApps.length} aria-valuenow={completedTasks}><span style={{ width: `${Math.round(progress * 100)}%` }} /></div>
            <p>{remainingTasks ? `${remainingTasks} mission${remainingTasks === 1 ? '' : 's'} left to unlock your first month.` : 'Passport complete — you are ready for the city.'}</p>
            <div className="journey-stamp-grid" aria-label="Journey stamps">
              {stageProgress.map((stage, index) => {
                const complete = completedStageIds.includes(stage.id);
                const active = selectedStage === stage.id;
                return <button key={stage.id} className={`journey-stamp ${complete ? 'is-complete' : ''} ${active ? 'is-active' : ''}`} onClick={() => onStageChange(stage.id)} aria-label={`${stage.label}: ${stage.complete} of ${stage.missions.length} missions complete`}>
                  <span>{complete ? '✓' : index + 1}</span><small>{stage.complete}/{stage.missions.length}</small>
                </button>;
              })}
            </div>
          </div>
          <nav className="journey-stage-controls" aria-label="Choose a stage">
            {JOURNEY_STAGES.map((stage, index) => (
              <button key={stage.id} className={selectedStage === stage.id ? 'is-active' : ''} onClick={() => onStageChange(stage.id)} aria-pressed={selectedStage === stage.id}>
                <span className="journey-control-number">{completedStageIds.includes(stage.id) ? '✓' : index + 1}</span>
                <span><strong>{stage.label}</strong><small>{stageProgress[index].complete}/{stageProgress[index].missions.length} missions · {stage.note}</small></span>
              </button>
            ))}
          </nav>
          <div className="journey-pack-preview">
            <p className="kicker">Starter pack</p>
            {starterApps.slice(0, 5).map((app) => <button key={app.id} onClick={() => onOpenApp(app)}><span aria-hidden="true">{installedIds.includes(app.id) ? '✓' : '○'}</span>{app.name}</button>)}
          </div>
        </aside>

        <div className="journey-scene-column">
          <SydneyJourneyMap city={location.slug} stage={selectedStage} progress={progress} completedStageIds={completedStageIds} onStageChange={onStageChange} />
          <p className="journey-scene-caption">Choose a district to take on its missions. Completed stops earn a passport stamp.</p>
        </div>
      </div>

      <section className="journey-tasks" aria-labelledby="journey-stage-apps">
        <header><div><p className="kicker">Current quest</p><h3 id="journey-stage-apps">{activeStage.label}</h3></div><p>{stageProgress.find((stage) => stage.id === selectedStage)?.complete ?? 0} of {stageApps.length} missions complete · {activeStage.note}</p></header>
        {nextMission && <button className="journey-next-quest" onClick={() => onOpenApp(nextMission)}>
          <span className="journey-next-badge">Next mission</span>
          <AppIcon app={nextMission} size="regular" />
          <span className="journey-next-copy"><strong>{nextMission.name}</strong><small>{nextMission.whyYouNeedIt}</small></span>
          <span className="journey-next-arrow" aria-hidden="true">→</span>
        </button>}
        <div className="journey-task-list">
          {stageApps.length ? stageApps.map((app) => (
            <button className={`journey-task ${installedIds.includes(app.id) ? 'is-complete' : ''}`} key={app.id} onClick={() => onOpenApp(app)}>
              <AppIcon app={app} size="small" />
              <span><strong>{app.name}</strong><small>{installedIds.includes(app.id) ? 'Mission complete' : app.whyYouNeedIt}</small></span>
              <span className="journey-task-arrow" aria-hidden="true">→</span>
            </button>
          )) : <p className="journey-empty">Nothing essential is waiting at this stage yet.</p>}
        </div>
      </section>

      <div className="journey-rail journey-rail-secondary" role="list" aria-label={`Suggested app timeline for ${location.city}`}>
        {JOURNEY_STAGES.map((stage, stageIndex) => {
          const stageApps = apps.filter((app) => app.installStage === stage.id && (app.priority === 'essential' || app.priority === 'recommended'));
          return (
            <div className={`journey-stage journey-stage-${stageIndex + 1}`} key={stage.id} role="listitem">
              <div className="journey-stage-top">
                <span className="journey-marker" aria-hidden="true">{stageIndex + 1}</span>
                <div><h3>{stage.label}</h3><p>{stage.note}</p></div>
              </div>
              <div className="journey-apps">
                {stageApps.length ? stageApps.map((app) => (
                  <button className="journey-app" key={app.id} onClick={() => onOpenApp(app)}>
                    <AppIcon app={app} size="small" />
                    <span><strong>{app.name}</strong><small>{installedIds.includes(app.id) ? 'Installed' : app.category}</small></span>
                    <span className="journey-arrow" aria-hidden="true">↗</span>
                  </button>
                )) : <p className="journey-empty">Nothing essential here yet.</p>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function PacksAndGuides({
  location,
  starterApps,
  locationApps,
  installedIds,
  onOpenApp,
  onOpenStarterGuide,
}: {
  location: CatalogueLocation;
  starterApps: CatalogueApp[];
  locationApps: CatalogueApp[];
  installedIds: string[];
  onOpenApp: (app: CatalogueApp) => void;
  onOpenStarterGuide: () => void;
}) {
  const studentAppIds = ['unidays', 'student-edge', 'lost-on-campus', 'wise', 'half-price', 'too-good-to-go', 'eatclub', 'return-and-earn'];
  const studentApps = locationApps.filter((app) => studentAppIds.includes(app.id));

  const driverAppIds = ['linkt', 'parknpay', 'live-traffic', 'fuelcheck', 'anytrip'];
  const driverApps = locationApps.filter((app) => driverAppIds.includes(app.id));

  return (
    <div className="packs-container">
      {/* 1. Essential Starter Pack */}
      <section className="pack-block" aria-labelledby="starter-pack-heading">
        <StarterPack
          location={location}
          apps={starterApps}
          installedIds={installedIds}
          onOpenApp={onOpenApp}
          onOpenGuide={onOpenStarterGuide}
        />
      </section>

      {/* 2. Student & Cheap Living Pack */}
      <section className="pack-block" aria-labelledby="student-pack-heading">
        <div className="pack-block-header">
          <div>
            <p className="kicker">Budget & Student Survival</p>
            <h2 id="student-pack-heading">Student & Cheap Living Pack</h2>
            <p>Discounts, campus navigators, cheap groceries, and surplus food rescues.</p>
          </div>
        </div>
        <div className="catalogue-grid">
          {studentApps.map((app) => (
            <AppCard key={app.id} app={app} location={location} installed={installedIds.includes(app.id)} onOpen={() => onOpenApp(app)} />
          ))}
        </div>
        <div className="pack-tips-card">
          <h3>💡 Sydney Student & Budget Life Hacks</h3>
          <ul className="tips-list">
            <li><strong>Wednesday 50% Supermarket Specials:</strong> Woolworths and Coles update half-price specials every Wednesday morning. Check the Half Price app to stock up.</li>
            <li><strong>Tertiary Travel Concessions:</strong> If enrolled in an eligible full-time course, apply for a Concession Opal card for 50% cheaper fares and weekend caps.</li>
            <li><strong>Free Study Spaces & Software:</strong> The State Library of NSW and local council libraries (e.g. City of Sydney) offer free ultra-fast Wi-Fi, quiet study desks, and free LinkedIn Learning subscriptions.</li>
            <li><strong>10¢ Container Deposit:</strong> Return aluminium cans and beverage bottles to TOMRA Return & Earn reverse vending machines across Sydney for instant bank refunds.</li>
          </ul>
        </div>
      </section>

      {/* 3. Driver & Commuter Pack */}
      {driverApps.length > 0 && (
        <section className="pack-block" aria-labelledby="driver-pack-heading">
          <div className="pack-block-header">
            <div>
              <p className="kicker">On The Road</p>
              <h2 id="driver-pack-heading">Driver & Toll Roads Pack</h2>
              <p>Essential utilities for navigating Sydney's motorways, tunnels, and street parking.</p>
            </div>
          </div>
          <div className="catalogue-grid">
            {driverApps.map((app) => (
              <AppCard key={app.id} app={app} location={location} installed={installedIds.includes(app.id)} onOpen={() => onOpenApp(app)} />
            ))}
          </div>
          <div className="pack-tips-card">
            <h3>🚗 Sydney Driving & Parking Essentials</h3>
            <ul className="tips-list">
              <li><strong>Cashless Toll Roads:</strong> Sydney motorways (M2, M4, M5, M8, Harbour Bridge/Tunnel) are 100% cashless. Link an e-tag account via Linkt within 3 days of travel to avoid costly admin notices.</li>
              <li><strong>Meter Extensions:</strong> Use Park'nPay in supported Sydney council zones to top up street parking meters straight from your phone without walking back to your vehicle.</li>
              <li><strong>Live Cameras:</strong> Check Live Traffic NSW before crossing the Harbour or using the M4/M8 during morning and afternoon peak hours.</li>
            </ul>
          </div>
        </section>
      )}

      {/* 4. Newcomer Rental & Workplace Safety */}
      <section className="pack-block" aria-labelledby="safety-guide-heading">
        <div className="pack-block-header">
          <div>
            <p className="kicker">Rights & Security</p>
            <h2 id="safety-guide-heading">Newcomer Rental & Fair Work Safety Guide</h2>
            <p>Know your legal rights when renting rooms or picking up casual work.</p>
          </div>
        </div>
        <div className="pack-tips-card">
          <h3>🛡️ Staying Safe with Classifieds, Sublets & Casual Jobs</h3>
          <ul className="tips-list">
            <li><strong>Rental Bond Lodgement:</strong> In NSW, residential rental bonds must be lodged with <em>NSW Fair Trading (Rental Bonds Online)</em>. Never pay cash bonds without an official signed receipt.</li>
            <li><strong>Never Pay Before Inspecting:</strong> When finding rooms on Flatmates, Gumtree, or community boards, always inspect the property in person and meet the flatmates before transferring deposits.</li>
            <li><strong>Fair Work Minimum Wage:</strong> All workers in Australia (including international students, Working Holiday visa holders, and migrants) are legally protected by the <em>Fair Work Ombudsman</em>. "Cash in hand" below the legal minimum wage is unlawful.</li>
            <li><strong>PayID & Scams:</strong> Legitimate sellers and landlords will never ask you to pay extra "upfront insurance fees" via PayID.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

function AppCard({ app, location, installed, onOpen }: {
  app: CatalogueApp;
  location: CatalogueLocation;
  installed: boolean;
  onOpen: () => void;
}) {
  return (
    <article className="catalogue-card">
      <div className="card-identity">
        <AppIcon app={app} />
        <div>
          <button className="app-title-button" onClick={onOpen}>{app.name}<span aria-hidden="true">→</span></button>
          <p>{app.category}</p>
        </div>
        <div className="card-labels">
          <span className={`priority-label priority-${app.priority}`}>{PRIORITY_LABELS[app.priority]}</span>
          {app.official && <span className="official-label">Official</span>}
        </div>
      </div>
      <p className="card-description">{app.shortDescription}</p>
      <p className="card-why">{app.whyYouNeedIt}</p>
      <div className="card-meta">
        <span>{getScopeLabel(app, location)}</span>
        <span>Install: {getInstallLabel(app)}</span>
        {installed && <span className="installed-note">✓ Installed</span>}
      </div>
      <PlatformLinks app={app} />
    </article>
  );
}

export default function App() {
  const [location, setLocation] = useState<CatalogueLocation>(initialLocation);
  const [activeTab, setActiveTab] = useState<MainTab>('browse');
  const [journeyStage, setJourneyStage] = useState<JourneyStageId>('before_arrival');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [selectedApp, setSelectedApp] = useState<CatalogueApp | null>(null);
  const [starterOpen, setStarterOpen] = useState(false);
  const [installedIds, setInstalledIds] = useState<string[]>(() => {
    const stored = loadStored<unknown>(INSTALLED_STORAGE_KEY, []);
    return Array.isArray(stored) && stored.every((item) => typeof item === 'string') ? stored : [];
  });
  const [starterProgress, setStarterProgress] = useState<StarterProgress>(() => {
    const stored = loadStored<unknown>(STARTER_PROGRESS_STORAGE_KEY, {});
    return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored as StarterProgress : {};
  });

  const locationApps = useMemo(() => CATALOGUE_APPS.filter((app) => appMatchesLocation(app, location)), [location]);
  const starterApps = useMemo(() => location.starterAppIds
    .map((id) => CATALOGUE_APPS.find((app) => app.id === id))
    .filter(Boolean) as CatalogueApp[], [location]);

  const filteredApps = useMemo(() => {
    const query = search.trim().toLowerCase();
    const priorityRank = { essential: 0, recommended: 1, optional: 2 } as const;
    const installRank = { before_arrival: 0, first_day: 1, first_week: 2, when_needed: 3 } as const;
    return locationApps
      .filter((app) => {
        const matchesSearch = !query || [app.name, app.category, app.publisher, app.shortDescription, app.whyYouNeedIt]
          .some((value) => value.toLowerCase().includes(query));
        const matchesCategory = category === 'All'
          || (category === 'Start here' ? app.priority === 'essential' : app.category === category);
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => priorityRank[a.priority] - priorityRank[b.priority]
        || installRank[a.installStage] - installRank[b.installStage]
        || a.rank - b.rank);
  }, [category, locationApps, search]);

  useEffect(() => {
    saveStored(LOCATION_STORAGE_KEY, location.slug);
    const route = `/apps/${location.slug}`;
    if (window.location.pathname !== route) window.history.replaceState({}, '', route);
    document.title = `Apps for ${location.city} — Landing Australia`;
    document.querySelector('meta[name="description"]')?.setAttribute(
      'content',
      `Useful apps for newcomers moving to ${location.city}, including Australia-wide and ${location.state} services.`,
    );
  }, [location]);

  useEffect(() => { saveStored(INSTALLED_STORAGE_KEY, installedIds); }, [installedIds]);
  useEffect(() => { saveStored(STARTER_PROGRESS_STORAGE_KEY, starterProgress); }, [starterProgress]);

  const toggleInstalled = (id: string) => setInstalledIds((current) => current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id]);

  const changeLocation = (slug: CitySlug) => {
    setLocation(getLocation(slug));
    setJourneyStage('before_arrival');
    setSearch('');
    setCategory('All');
    setSelectedApp(null);
    setStarterOpen(false);
  };

  const updateStarterStep = (step: number) => {
    const safeStep = Math.max(0, Math.min(step, starterApps.length));
    setStarterProgress((current) => ({ ...current, [location.slug]: safeStep }));
  };

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
  };

  const resetFilters = () => { setSearch(''); setCategory('All'); };
  const completedStarterApps = starterApps.filter((app) => installedIds.includes(app.id)).length;
  const hasCityScopedApps = locationApps.some((app) => app.scope === 'city');

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <a className="brand" href="#top" onClick={() => setActiveTab('browse')}>
          <span className="brand-pin" aria-hidden="true">LA</span>
          <span><strong>Landing Australia</strong><small>Useful local apps for starting life here</small></span>
        </a>
        <nav aria-label="Primary navigation">
          <button className={activeTab === 'browse' ? 'is-active' : ''} onClick={() => setActiveTab('browse')}>All Apps</button>
          <button className={activeTab === 'journey' ? 'is-active' : ''} onClick={() => setActiveTab('journey')}>First 30 Days</button>
          <button
            onClick={() => setActiveTab('packs')}
            className={activeTab === 'packs' ? 'is-active' : ''}
            title={`${completedStarterApps} of ${starterApps.length} starter apps marked installed`}
            aria-label={`Open packs & guides; ${completedStarterApps} of ${starterApps.length} starter apps marked installed`}
          >
            Packs <span aria-hidden="true">{completedStarterApps}/{starterApps.length} <em>installed</em></span>
          </button>
        </nav>
      </header>

      <main id="top">
        <p className="sr-only" role="status" aria-live="polite">Showing apps for {location.city}, {location.state}.</p>
        <section className="catalogue-masthead" aria-labelledby="page-title">
          <div>
            <p className="kicker">{location.city} edition · independent newcomer guide</p>
            <h1 id="page-title">Apps for {location.city}</h1>
            <p>Apps worth installing when you’re starting life here.</p>
          </div>
          <div className="location-control">
            <label htmlFor="location-select">Your location</label>
            <div className="location-select-wrap">
              <select id="location-select" value={location.slug} onChange={(event) => changeLocation(event.target.value as CitySlug)}>
                {LOCATIONS.map((item) => <option key={item.slug} value={item.slug}>{item.city}, {item.state}</option>)}
              </select>
              <span aria-hidden="true">↓</span>
            </div>
            <p>Showing Australia-wide and {location.state} picks for {location.city}{hasCityScopedApps ? `, plus ${location.city}-specific tools` : ''}.</p>
          </div>
        </section>

        {/* Tab Navigation Bar */}
        <nav className="main-tabs-bar" aria-label="Sections">
          <div className="main-tabs-inner">
            <button
              className={`main-tab-btn ${activeTab === 'browse' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('browse')}
              aria-selected={activeTab === 'browse'}
              role="tab"
            >
              <span>📱 All Apps</span>
              <span className="main-tab-badge">{locationApps.length}</span>
            </button>
            <button
              className={`main-tab-btn ${activeTab === 'journey' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('journey')}
              aria-selected={activeTab === 'journey'}
              role="tab"
            >
              <span>🗓️ First 30 Days</span>
              <span className="main-tab-badge">4 stages</span>
            </button>
            <button
              className={`main-tab-btn ${activeTab === 'packs' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('packs')}
              aria-selected={activeTab === 'packs'}
              role="tab"
            >
              <span>🎒 Packs & Guides</span>
              <span className="main-tab-badge">Starter, Student, Driver</span>
            </button>
          </div>
        </nav>

        <div id="main-content">
          {/* TAB 1: ALL APPS */}
          {activeTab === 'browse' && (
            <section className="catalogue-section" id="catalogue" aria-labelledby="catalogue-heading">
              <header className="catalogue-header">
                <div><p className="kicker">Browse by need</p><h2 id="catalogue-heading">The full {location.city} catalogue</h2></div>
                <p role="status" aria-live="polite">{filteredApps.length} {filteredApps.length === 1 ? 'useful pick' : 'useful picks'}</p>
              </header>

              <div className="catalogue-controls">
                <div className="category-tabs" role="group" aria-label="Filter by category">
                  {(['All', ...CATEGORIES] as CategoryFilter[]).map((value) => (
                    <button key={value} className={category === value ? 'is-active' : ''} onClick={() => setCategory(value)} aria-pressed={category === value}>{value}</button>
                  ))}
                </div>
                <form className="catalogue-search" role="search" onSubmit={submitSearch}>
                  <label htmlFor="catalogue-search">Search these apps</label>
                  <div><input id="catalogue-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Try renting, jobs or transport" /><button type="submit">Search</button></div>
                </form>
              </div>

              {filteredApps.length ? (
                <div className="catalogue-grid">
                  {filteredApps.map((app) => (
                    <AppCard key={app.id} app={app} location={location} installed={installedIds.includes(app.id)} onOpen={() => setSelectedApp(app)} />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <h3>No useful match yet.</h3>
                  <p>Try a broader search or return to all {location.city} apps.</p>
                  <button onClick={resetFilters}>Show every app</button>
                </div>
              )}
            </section>
          )}

          {/* TAB 2: FIRST 30 DAYS JOURNEY */}
          {activeTab === 'journey' && (
            <FirstThirtyDays
              location={location}
              apps={locationApps}
              starterApps={starterApps}
              installedIds={installedIds}
              selectedStage={journeyStage}
              onStageChange={setJourneyStage}
              onOpenApp={setSelectedApp}
            />
          )}

          {/* TAB 3: PACKS & GUIDES */}
          {activeTab === 'packs' && (
            <PacksAndGuides
              location={location}
              starterApps={starterApps}
              locationApps={locationApps}
              installedIds={installedIds}
              onOpenApp={setSelectedApp}
              onOpenStarterGuide={() => setStarterOpen(true)}
            />
          )}
        </div>

        <section className="method-section">
          <h2>Local enough to be useful.</h2>
          <p>National apps appear everywhere. State and city tools only appear where they belong. Official services are labelled; commercial apps are not endorsements.</p>
        </section>
      </main>

      <footer className="site-footer"><span>Landing Australia</span><span>{location.city} edition · Independent catalogue · Reviewed 30 August 2026</span></footer>

      {selectedApp && (
        <AppDetail
          key={selectedApp.id}
          app={selectedApp}
          location={location}
          installed={installedIds.includes(selectedApp.id)}
          onToggleInstalled={() => toggleInstalled(selectedApp.id)}
          onClose={() => setSelectedApp(null)}
        />
      )}
      {starterOpen && (
        <StarterGuide
          location={location}
          apps={starterApps}
          step={starterProgress[location.slug] ?? 0}
          installedIds={installedIds}
          onStepChange={updateStarterStep}
          onToggleInstalled={toggleInstalled}
          onClose={() => setStarterOpen(false)}
        />
      )}
    </div>
  );
}
