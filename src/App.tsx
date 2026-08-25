import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import {
  AppCategory,
  AppTier,
  CATEGORIES,
  COLLECTIONS,
  STARTER_PACK,
  SYDNEY_APPS,
  SydneyApp,
  TIER_LABELS,
} from './data/sydneyApps';
import './styles.css';

const STORAGE_KEY = 'landing-sydney-library-v1';
type TierFilter = 'all' | AppTier;

function loadSavedApps(): string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })
    .format(new Date(`${date}T00:00:00`));
}

function readableForeground(hex: string) {
  const value = hex.replace('#', '');
  const number = Number.parseInt(value.length === 3 ? value.split('').map((part) => part + part).join('') : value, 16);
  const red = (number >> 16) & 255;
  const green = (number >> 8) & 255;
  const blue = number & 255;
  return (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255 > 0.62 ? '#0f172a' : '#ffffff';
}

function AppIcon({ app, size = 'regular' }: { app: SydneyApp; size?: 'small' | 'regular' | 'large' }) {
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

function SaveButton({ app, saved, onToggle, compact = false }: { app: SydneyApp; saved: boolean; onToggle: () => void; compact?: boolean }) {
  return (
    <button
      className={`save-control ${saved ? 'is-saved' : ''} ${compact ? 'is-compact' : ''}`}
      onClick={(event) => { event.stopPropagation(); onToggle(); }}
      aria-pressed={saved}
      aria-label={`${saved ? 'Remove' : 'Save'} ${app.name} ${saved ? 'from' : 'to'} saved apps`}
    >
      <span aria-hidden="true">{saved ? '★' : '☆'}</span>
      {!compact && (saved ? 'Saved' : 'Save')}
    </button>
  );
}

function AppEntry({ app, index, saved, onSave, onOpen }: { app: SydneyApp; index: number; saved: boolean; onSave: () => void; onOpen: () => void }) {
  return (
    <article className="app-entry" style={{ '--entry-index': index } as CSSProperties}>
      <button className="app-entry-main" onClick={onOpen} aria-label={`View details for ${app.name}`}>
        <AppIcon app={app} />
        <span className="app-entry-copy">
          <span className="app-entry-heading"><strong>{app.name}</strong><span aria-hidden="true">↗</span></span>
          <span className="app-description">{app.description}</span>
          <span className="app-meta">{app.category} · {app.cost} · {app.platforms.join(', ')}</span>
        </span>
      </button>
      <div className="app-entry-side">
        <span className={`editorial-label label-${app.tier}`}>{TIER_LABELS[app.tier]}</span>
        {app.official && <span className="official-label">Official</span>}
        <SaveButton app={app} saved={saved} onToggle={onSave} compact />
      </div>
    </article>
  );
}

function AppDetail({ app, saved, onSave, onClose }: { app: SydneyApp; saved: boolean; onSave: () => void; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('modal-open');
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.classList.remove('modal-open'); };
  }, [onClose]);

  return (
    <div className="detail-backdrop" role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }}>
      <aside className="detail-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <div className="detail-toolbar"><span>{app.category} · {app.location}</span><button onClick={onClose} aria-label="Close app details">Close ×</button></div>
        <div className="detail-identity"><AppIcon app={app} size="large" /><div><h2 id="detail-title">{app.name}</h2><p>{app.publisher}</p></div></div>
        <p className="detail-description">{app.description}</p>
        <section className="detail-note"><h3>Why it belongs here</h3><p>{app.why}</p></section>
        <section className="detail-note detail-caveat"><h3>Worth knowing</h3><p>{app.caveat}</p></section>
        <dl className="app-facts">
          <div><dt>Cost</dt><dd>{app.cost}</dd></div>
          <div><dt>Available on</dt><dd>{app.platforms.join(' · ')}</dd></div>
          <div><dt>Best for</dt><dd>{app.audiences.join(' · ')}</dd></div>
          <div><dt>Reviewed</dt><dd>{formatDate(app.reviewedOn)}</dd></div>
        </dl>
        <div className="detail-actions"><a href={app.url} target="_blank" rel="noreferrer">Visit official page <span aria-hidden="true">↗</span></a><SaveButton app={app} saved={saved} onToggle={onSave} /></div>
        <p className="external-note">Direct publisher link. No affiliate redirect.{app.iconSource && <> App artwork verified via the <a href={app.iconSource} target="_blank" rel="noreferrer">Australian App Store</a>.</>}</p>
      </aside>
    </div>
  );
}

export default function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | AppCategory>('All');
  const [tier, setTier] = useState<TierFilter>('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>(loadSavedApps);
  const [selectedApp, setSelectedApp] = useState<SydneyApp | null>(null);
  const [collectionId, setCollectionId] = useState<string | null>(null);

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds)); }, [savedIds]);

  const filteredApps = useMemo(() => {
    const query = search.trim().toLowerCase();
    const collection = COLLECTIONS.find((item) => item.id === collectionId);
    return SYDNEY_APPS.filter((app) => {
      const matchesSearch = !query || [app.name, app.description, app.why, app.publisher, app.category]
        .some((value) => value.toLowerCase().includes(query));
      return matchesSearch
        && (category === 'All' || app.category === category)
        && (tier === 'all' || app.tier === tier)
        && (!savedOnly || savedIds.includes(app.id))
        && (!collection || collection.appIds.includes(app.id));
    });
  }, [category, collectionId, savedIds, savedOnly, search, tier]);

  const starterApps = STARTER_PACK.map((id) => SYDNEY_APPS.find((app) => app.id === id)).filter(Boolean) as SydneyApp[];
  const activeCollection = COLLECTIONS.find((item) => item.id === collectionId);

  const toggleSaved = (id: string) => setSavedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  const scrollToCatalogue = () => document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
  const resetFilters = () => { setSearch(''); setCategory('All'); setTier('all'); setSavedOnly(false); setCollectionId(null); };
  const chooseCategory = (value: 'All' | AppCategory) => { setCategory(value); setCollectionId(null); setSavedOnly(false); scrollToCatalogue(); };
  const showCollection = (id: string) => { setCollectionId(id); setCategory('All'); setTier('all'); setSavedOnly(false); scrollToCatalogue(); };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#catalogue">Skip to app catalogue</a>
      <header className="site-header">
        <a className="brand" href="#top" onClick={resetFilters}><span className="brand-pin" aria-hidden="true">LA</span><span><strong>Landing Australia</strong><small>Sydney edition · useful apps for city life</small></span></a>
        <nav aria-label="Primary navigation">
          <a href="#catalogue">Browse</a>
          <a href="#collections">App lists</a>
          <button className={savedOnly ? 'is-active' : ''} onClick={() => { setSavedOnly((current) => !current); setCollectionId(null); scrollToCatalogue(); }}>Saved <span>{savedIds.length}</span></button>
        </nav>
      </header>

      <main id="top">
        <section className="intro-section">
          <div className="intro-copy">
            <p className="kicker">Sydney edition · independent app catalogue</p>
            <h1>Find the app before you need it.</h1>
            <p>Useful downloads and web services for getting around, renting, working and settling into Sydney.</p>
            <p className="catalogue-trust">{SYDNEY_APPS.length} reviewed picks · {SYDNEY_APPS.filter((app) => app.official).length} official services · no paid positions</p>
          </div>
          <div className="search-workspace">
            <label htmlFor="main-search">What are you trying to do?</label>
            <div className="main-search-field"><input id="main-search" type="search" value={search} onChange={(event) => { setSearch(event.target.value); setCollectionId(null); }} placeholder="Search renting, transport, safety…" /><a href="#catalogue" aria-label="View search results">Search</a></div>
            <div className="quick-searches" aria-label="Popular categories"><span>Common needs</span><button onClick={() => chooseCategory('Housing')}>Rent a home</button><button onClick={() => chooseCategory('Transport')}>Get around</button><button onClick={() => chooseCategory('Work')}>Find work</button></div>
          </div>
        </section>

        <section className="starter-shelf" aria-labelledby="starter-title">
          <div className="starter-intro"><p>Start here</p><h2 id="starter-title">A sensible first six</h2></div>
          <div className="starter-list">{starterApps.map((app) => <button key={app.id} onClick={() => setSelectedApp(app)}><AppIcon app={app} size="small" /><span><strong>{app.name}</strong><small>{app.category}</small></span></button>)}</div>
        </section>

        <section className="catalogue-section" id="catalogue" aria-labelledby="catalogue-heading">
          <header className="catalogue-header"><div><p className="kicker">Browse the catalogue</p><h2 id="catalogue-heading">{savedOnly ? 'Your saved apps' : activeCollection?.title ?? 'All useful apps'}</h2></div><p role="status" aria-live="polite">{filteredApps.length} {filteredApps.length === 1 ? 'result' : 'results'}</p></header>

          <div className="catalogue-controls">
            <div className="category-tabs" role="group" aria-label="Filter by category">{CATEGORIES.map((value) => <button key={value} className={category === value ? 'is-active' : ''} onClick={() => chooseCategory(value)}>{value}</button>)}</div>
            <div className="secondary-controls">
              <label><span>Filter these results</span><input type="search" value={search} onChange={(event) => { setSearch(event.target.value); setCollectionId(null); }} placeholder="Type an app or task" /></label>
              <label><span>Show</span><select value={tier} onChange={(event) => { setTier(event.target.value as TierFilter); setCollectionId(null); }}><option value="all">All recommendations</option><option value="essential">Essential</option><option value="popular">Popular</option><option value="hidden-gem">Hidden gems</option></select></label>
              {(search || category !== 'All' || tier !== 'all' || savedOnly || collectionId) && <button className="reset-control" onClick={resetFilters}>Clear filters</button>}
            </div>
          </div>

          {filteredApps.length ? <div className="app-grid">{filteredApps.map((app, index) => <AppEntry key={app.id} app={app} index={index} saved={savedIds.includes(app.id)} onSave={() => toggleSaved(app.id)} onOpen={() => setSelectedApp(app)} />)}</div> : <div className="empty-state"><h3>No useful match yet.</h3><p>Try a broader search or return to the full catalogue.</p><button onClick={resetFilters}>Show every app</button></div>}
        </section>

        <section className="collections-section" id="collections" aria-labelledby="collections-heading">
          <div className="collections-heading"><p className="kicker">Ready-made lists</p><h2 id="collections-heading">When you know the problem, but not the app.</h2></div>
          <div className="collection-list">{COLLECTIONS.map((collection, index) => <button key={collection.id} onClick={() => showCollection(collection.id)}><span className="collection-index">{index + 1}</span><span><small>{collection.eyebrow}</small><strong>{collection.title}</strong><span>{collection.description}</span></span><span className="collection-count">{collection.appIds.length} apps <b aria-hidden="true">↗</b></span></button>)}</div>
        </section>

        <section className="method-section"><h2>Chosen for usefulness, not reach.</h2><p>Official tools are identified. Independent apps include a limitation worth knowing. Every entry links directly to its publisher and carries a review date.</p></section>
      </main>

      <footer className="site-footer"><span>Landing Australia</span><span>Sydney edition · Independent catalogue · Updated 25 August 2026</span></footer>
      {selectedApp && <AppDetail app={selectedApp} saved={savedIds.includes(selectedApp.id)} onSave={() => toggleSaved(selectedApp.id)} onClose={() => setSelectedApp(null)} />}
    </div>
  );
}
