import { useEffect, useMemo, useRef, useState } from 'react';
import { BrainCircuit, Network, Bot, Cpu, ArrowDownAZ, ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, BookOpen, Check, ChevronRight, Clock3, Layers3, RotateCcw, Search, Shuffle, Sparkles, X } from 'lucide-react';
import { categories, dailyTerm, filterTerms, slugify, terms, sets, termsForSet } from './data/terms.js';
import { explanations } from './data/explanations.js';
import { readIds, readVisitedIds, writeIds, readRandomBatch, randomBatchKey, readActiveSet, writeActiveSet } from './storage.js';
import { randomTermIds } from './learning.js';
import { version } from '../package.json';

const categoryIcons = { 'Artificial Intelligence Fundamentals': BrainCircuit, 'Machine Learning': Cpu, 'Deep Learning and Neural Networks': Network, 'Modern AI and LLM Terminology': Bot };
const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const descriptions = {
  library: ['Understand AI.', 'One term at a time.', 'From the fundamentals to the frontier. Explore 200 essential concepts, explained in a few clear sentences.'],
  saved: ['Good ideas.', 'Worth keeping.', 'Your personal collection of concepts to come back to.'],
  recent: ['Keep learning.', 'Pick up here.', 'A little reminder of the ideas you’ve explored recently.'],
  random: ['Ten little ideas.', 'A fresh perspective.', 'Click Shuffle 10 terms to choose up to ten unopened terms. Your set stays here until you click shuffle again.'],
};
const pageLabels = { library: 'All terms', saved: 'Saved terms', recent: 'Recently viewed', random: 'Random 10' };
const termHref = (id, view) => `#/term/${id}?from=${view}&set=${terms.find(term => term.id === id)?.set || 'set-1'}`;

function useRoute() {
  const [route, setRoute] = useState(() => location.hash.slice(1) || '/library');
  useEffect(() => {
    const handler = () => setRoute(location.hash.slice(1) || '/library');
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);
  return route;
}

function NetworkArt() {
  const nodes = [[48,60],[48,130],[48,200],[140,38],[140,108],[140,178],[232,65],[232,145],[310,108]];
  const links = [[0,3],[0,4],[1,3],[1,4],[1,5],[2,4],[2,5],[3,6],[3,7],[4,6],[4,7],[5,6],[5,7],[6,8],[7,8]];
  return <svg className="network-art" viewBox="0 0 360 240" fill="none" aria-hidden="true">
    <defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#cbd5e1" /></pattern></defs>
    <rect width="360" height="240" fill="url(#dots)" />
    {links.map(([a,b],i)=><path key={i} d={`M${nodes[a]} L${nodes[b]}`} stroke={i%4===0?'#2563eb':'#cfdaeb'} strokeWidth={i%4===0?2:1} />)}
    {nodes.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={i===8?19:14} fill={i===8?'#2563eb':'white'} stroke={i===8?'#2563eb':'#b9ccec'} strokeWidth="2" /><circle cx={x} cy={y} r={i===8?6:4} fill={i===8?'#fff':'#2563eb'} /></g>)}
  </svg>;
}

function CategoryBadge({ category }) {
  return <span className={`category-badge ${slugify(category)}`}><span />{category}</span>;
}

export default function App() {
  const route = useRoute();
  const isDetail = route.startsWith('/term/');
  const routeView = route.split('?')[0].slice(1);
  const [listView, setListView] = useState('library');
  const origin = new URLSearchParams(route.split('?')[1] || '').get('from');
  const view = isDetail ? (pageLabels[origin] ? origin : listView) : (pageLabels[routeView] ? routeView : 'library');
  const term = isDetail ? terms.find(item => item.id === route.slice(6).split('?')[0]) : null;
  const requestedSet = new URLSearchParams(route.split('?')[1] || '').get('set');
  const setId = term?.set || (sets.some(set => set.id === requestedSet) ? requestedSet : readActiveSet());
  const currentSet = sets.find(set => set.id === setId);
  const setTerms = useMemo(() => termsForSet(setId), [setId]);
  const setIds = useMemo(() => new Set(setTerms.map(term => term.id)), [setTerms]);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [letter, setLetter] = useState('All');
  const [sort, setSort] = useState('az');
  const [saved, setSaved] = useState(() => readIds('ai-terms:saved'));
  const [recent, setRecent] = useState(() => readIds('ai-terms:recent'));
  const [visited, setVisited] = useState(readVisitedIds);
  const [randomBatches, setRandomBatches] = useState(() => Object.fromEntries(sets.map(set => [set.id, readRandomBatch(set.id)])));
  const randomBatch = randomBatches[setId];
  const scopedVisited = visited.filter(id => setIds.has(id));
  const scopedSaved = saved.filter(id => setIds.has(id));
  const scopedRecent = recent.filter(id => setIds.has(id));
  const updateRandomBatch = ids => setRandomBatches(previous => ({ ...previous, [setId]: ids }));
  const resetVisited = () => setVisited(previous => previous.filter(id => !setIds.has(id)));
  const [notice, setNotice] = useState('');
  const searchRef = useRef(null);
  const headingRef = useRef(null);
  const mainRef = useRef(null);
  const mounted = useRef(false);
  const featured = dailyTerm(new Date(), setId);

  useEffect(() => {
    if (!isDetail) setListView(view);
    if (mounted.current) {
      mainRef.current?.scrollTo({ top: 0 });
      headingRef.current?.focus({ preventScroll: true });
    }
    mounted.current = true;
  }, [route]);

  useEffect(() => {
    if (!term) return;
    const inTermSet = new Set(termsForSet(term.set).map(item => item.id));
    setRecent(previous => [...[term.id, ...previous.filter(id => id !== term.id && inTermSet.has(id))].slice(0, 50), ...previous.filter(id => !inTermSet.has(id))]);
    setVisited(previous => previous.includes(term.id) ? previous : [...previous, term.id]);
  }, [term?.id]);

  useEffect(() => {
    if (!writeIds('ai-terms:recent', recent)) setNotice('Recent history could not be saved on this device.');
  }, [recent]);
  useEffect(() => {
    if (!writeIds('ai-terms:visited', visited)) setNotice('Clicked terms could not be saved on this device.');
  }, [visited]);
  useEffect(() => {
    for (const set of sets) {
      if (!writeIds(randomBatchKey(set.id), randomBatches[set.id])) setNotice('Your random ten could not be saved on this device.');
    }
  }, [randomBatches]);
  useEffect(() => {
    if (!writeActiveSet(setId)) setNotice('Your library selection could not be saved on this device.');
  }, [setId]);

  useEffect(() => {
    const onKey = event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (isDetail || view === 'random') {
          location.hash = `/${view === 'random' ? 'library' : view}?set=${setId}`;
          requestAnimationFrame(() => searchRef.current?.focus());
        } else searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isDetail, view, setId]);

  function navigate(next, nextCategory = 'All', nextSet = setId) {
    setCategory(nextCategory); setQuery(''); setLetter('All');
    setSort(next === 'recent' ? 'recent' : 'az');
    location.hash = `/${next}?set=${nextSet}`;
    mainRef.current?.scrollTo({ top: 0 });
  }
  function toggleSaved(id) {
    const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
    setSaved(next);
    if (!writeIds('ai-terms:saved', next)) setNotice('Your change is available for this session, but could not be saved on this device.');
  }
  function surprise() {
    const candidates = setTerms.filter(item => item.id !== term?.id);
    location.hash = termHref(candidates[Math.floor(Math.random() * candidates.length)].id, view);
  }

  const filtered = useMemo(() => {
    if (view === 'random') return randomBatch.map(id => terms.find(term => term.id === id));
    const result = filterTerms({ set: setId, query, category, letter, ids: view === 'saved' ? saved : view === 'recent' ? recent : null });
    if (sort === 'za') result.reverse();
    if (sort === 'recent') result.sort((a, b) => recent.indexOf(a.id) - recent.indexOf(b.id));
    return result;
  }, [query, category, letter, view, saved, recent, sort, randomBatch, setId]);
  const availableLetters = new Set(filterTerms({ set: setId, query, category, ids: view === 'saved' ? saved : view === 'recent' ? recent : null }).map(item => item.name[0]));
  const groups = [];
  for (const item of filtered) {
    const key = view === 'random' ? 'Your ten terms' : sort === 'recent' ? 'Latest visits' : item.name[0];
    if (groups.at(-1)?.key !== key) groups.push({ key, items: [] });
    groups.at(-1).items.push(item);
  }
  const related = term ? setTerms.filter(item => item.category === term.category && item.id !== term.id).slice(0, 3) : [];
  const description = descriptions[view];
  const randomOpened = randomBatch.filter(id => visited.includes(id)).length;

  return <div className="app-shell">
    <a className="skip-link" href="#main-content" onClick={e => { e.preventDefault(); mainRef.current?.focus(); }}>Skip to content</a>
    <aside className="sidebar" aria-label="Main navigation">
      <a className="brand" href="#/library" onClick={e => { e.preventDefault(); navigate('library'); }} aria-label="AI Terms home"><span className="brand-mark"><svg viewBox="0 0 256 256" fill="none" aria-hidden="true"><path d="m68 180 60-108 60 108M91 139h74" stroke="currentColor" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><circle cx="128" cy="72" r="17" fill="currentColor"/><circle cx="68" cy="180" r="17" fill="currentColor"/><circle cx="188" cy="180" r="17" fill="#a7f3d0"/></svg></span><span>AI Terms<span className="brand-dot">.</span></span></a>
      <div className="sidebar-tagline">Your field guide to artificial intelligence.</div>
      <div className="nav-label">YOUR LIBRARY</div>
      <nav className="primary-nav">
        <button aria-label="All terms" className={view === 'library' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('library')} aria-current={view === 'library' ? 'page' : undefined}><BookOpen size={19} /><span>All terms</span><span className="nav-count">{setTerms.length}</span></button>
        <button aria-label="Saved terms" className={view === 'saved' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('saved')} aria-current={view === 'saved' ? 'page' : undefined}><Bookmark size={19} /><span>Saved terms</span>{scopedSaved.length > 0 && <span className="nav-count">{scopedSaved.length}</span>}</button>
        <button aria-label="Recently viewed" className={view === 'recent' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('recent')} aria-current={view === 'recent' ? 'page' : undefined}><Clock3 size={19} /><span>Recently viewed</span></button>
        <button aria-label="Random 10" className={view === 'random' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('random')} aria-current={view === 'random' ? 'page' : undefined}><Shuffle size={19} /><span>Random 10</span><span className="nav-count">10</span></button>
      </nav>
      <div className="nav-label subjects-label">EXPLORE BY SUBJECT</div>
      <nav className="subject-nav" aria-label="Subjects">{categories.map(item => {
        const Icon = categoryIcons[item];
        return <button key={item} className={`subject-item ${slugify(item)} ${category === item && view === 'library' ? 'selected' : ''}`} onClick={() => navigate('library', item)} aria-pressed={category === item && view === 'library'}><span className="subject-icon"><Icon size={17} /></span><span className="subject-name">{item}</span><span className="subject-count">{setTerms.filter(t => t.category === item).length}</span></button>;
      })}</nav>
      <div className="sidebar-bottom">
        <button className="compact-discover" onClick={surprise}><Shuffle size={15} />Discover a term<ArrowUpRight size={15} /></button>
        <div className="curiosity-card"><Sparkles size={22} strokeWidth={1.5} /><h3>Stay curious.</h3><p>Your next big idea starts<br />with a little understanding.</p><button onClick={surprise}>Discover a term <ArrowUpRight size={16} /></button></div>
        <div className="offline-status"><span />Always available offline<span className="version">v{version}</span></div>
      </div>
    </aside>

    <div className="workspace">
      <header className="topbar">
        <div className="breadcrumb"><span>{currentSet.name}</span><ChevronRight size={14} /><span>{isDetail ? 'Term definition' : pageLabels[view]}</span></div>
        <div className="topbar-right"><span className="personal-label">LEARN SOMETHING NEW</span><span className="profile-monogram" aria-hidden="true">AI</span></div>
      </header>

      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <div className={`content ${isDetail ? 'detail-content' : ''}`}>
          <div className="library-switcher" role="group" aria-label="Choose library">
            {sets.map(set => <button key={set.id} aria-label={set.name} aria-pressed={set.id === setId} className={set.id === setId ? 'library-option active' : 'library-option'} onClick={() => navigate(isDetail ? 'library' : view, 'All', set.id)}>
              <Layers3 size={19} aria-hidden="true" /><span><strong>{set.name}</strong><small>{set.subtitle}</small></span><span className="library-size">200 terms</span>{set.id === setId && <Check size={15} aria-hidden="true" />}
            </button>)}
          </div>
          {isDetail ? term ? <>
            <a className="back-link" href={`#/${view}`}><ArrowLeft size={17} />Back to {pageLabels[view].toLowerCase()}</a>
            <div className="detail-eyebrow"><CategoryBadge category={term.category} /><span>YOUR AI KNOWLEDGE, CONNECTED</span></div>
            <div className="detail-title-row"><div><h1 ref={headingRef} tabIndex={-1}>{term.name}<span className="title-period">.</span></h1>{term.abbreviation && <div className="detail-abbreviation">Also known as <strong>{term.abbreviation}</strong></div>}</div>
              <button className={`save-detail ${saved.includes(term.id) ? 'is-saved' : ''}`} onClick={() => toggleSaved(term.id)} aria-pressed={saved.includes(term.id)}>{saved.includes(term.id) ? <Check size={17} /> : <Bookmark size={17} />}{saved.includes(term.id) ? 'Saved' : 'Save term'}</button>
            </div>
            <article className="definition-card">
              <div className="eyebrow"><BookOpen size={16} />IN PLAIN ENGLISH</div>
              <p>{term.definition}</p>
              <details key={term.id} className="term-explanation">
                <summary>Read a longer explanation</summary>
                <div className="explanation-text">
                  {explanations.get(term.id).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </details>
              <div className="definition-footer"><span className={`mini-dot ${slugify(term.category)}`} />{term.category}<span className="reading-time">A little clarity, every day.</span></div>
            </article>
            <section className="related-section"><div className="section-heading"><h2>Connect the dots</h2><span>More from {term.category}</span></div><div className="related-grid">{related.map(item => <a href={termHref(item.id, view)} className={`related-card ${visited.includes(item.id) ? 'is-opened' : ''}`} key={item.id}><CategoryBadge category={item.category} /><h3>{item.name}</h3>{visited.includes(item.id) && <span className="opened-label"><Check size={12} />Opened</span>}<ArrowUpRight size={20} /></a>)}</div></section>
            <div className="detail-bottom"><span>There’s always another idea to explore.</span><button onClick={surprise}><Shuffle size={16} />Surprise me</button></div>
          </> : <div className="empty-state"><BookOpen size={32} /><h1 ref={headingRef} tabIndex={-1}>Term not found</h1><p>That term isn’t in this glossary.</p><button className="primary-button" onClick={() => navigate('library')}>Explore all terms <ArrowRight size={16} /></button></div> : <>
            <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="tiny-line" />YOUR AI KNOWLEDGE, CONNECTED</div><h1 ref={headingRef} tabIndex={-1}>{description[0]}<br /><em>{description[1]}</em></h1><p>{description[2]}</p></div><NetworkArt /></section>
            {view === 'library' && <a href={termHref(featured.id, view)} className={`daily-card ${visited.includes(featured.id) ? 'is-opened' : ''}`}><span className="daily-icon"><Sparkles size={23} strokeWidth={1.5} /></span><div className="daily-text"><span className="eyebrow">A TERM A DAY</span><span className="daily-title">{featured.name} <span className="daily-separator">/</span> <span className="daily-subtitle">A new idea to add to your vocabulary.</span></span></div><span className="daily-cta">{visited.includes(featured.id) ? 'Opened' : 'Let’s explore'} <ArrowRight size={18} /></span></a>}
            <section className="glossary" aria-label="Glossary">
              <div className="section-heading glossary-heading"><div><h2>{view === 'library' ? 'Explore the glossary' : view === 'random' ? 'Your random ten' : pageLabels[view]}</h2><span className="total-badge">{view === 'saved' ? scopedSaved.length : view === 'recent' ? scopedRecent.length : view === 'random' ? randomBatch.length : setTerms.length} terms</span></div>{view === 'random' ? <button className="shuffle-ten" disabled={scopedVisited.length === setTerms.length} onClick={() => updateRandomBatch(randomTermIds(visited, setId))}><Shuffle size={16} />Shuffle 10 terms</button> : <label className="sort-control"><ArrowDownAZ size={16} /><span className="sr-only">Sort terms</span><select value={sort} onChange={event => setSort(event.target.value)}>{view === 'recent' && <option value="recent">Most recent</option>}<option value="az">A to Z</option><option value="za">Z to A</option></select></label>}</div>
              <div className="learning-toolbar"><span className="learning-count" role="status"><Check size={14} /><strong>{scopedVisited.length}</strong> of {setTerms.length} terms opened</span><button className="reset-clicked" disabled={!scopedVisited.length} onClick={resetVisited}><RotateCcw size={14} />Reset clicked terms</button></div>
              {view === 'random' ? <div className="random-session"><div><span className="eyebrow">{currentSet.name.toUpperCase()} · YOUR OWN RANDOM 10</span><p role="status">{!randomBatch.length ? (scopedVisited.length === setTerms.length ? 'Every term has been opened.' : 'Ready when you are.') : randomOpened === randomBatch.length ? `All ${randomBatch.length} opened. Nicely done.` : `${randomOpened} of ${randomBatch.length} opened`}</p><span>{setTerms.length - scopedVisited.length} unopened terms remain in {currentSet.name}. Shuffle skips every term you’ve opened.</span><span className="session-hint">This set stays here when you return, even after restarting the app.</span></div><progress aria-label="Random ten progress" value={randomOpened} max={randomBatch.length || 1} /></div> : <><div className="filters"><div className="category-tabs" role="group" aria-label="Filter by subject">{['All', ...categories].map(item => {
                const Icon = categoryIcons[item];
                return <button key={item} onClick={() => { setCategory(item); setLetter('All'); }} className={category === item ? 'category-tab selected' : 'category-tab'} aria-pressed={category === item}>{Icon && <Icon size={15} />}{item === 'All' ? 'All terms' : item}</button>;
              })}</div>
              <div className="search-container"><Search size={19} /><label className="sr-only" htmlFor="term-search">Search terms or abbreviations</label><input ref={searchRef} id="term-search" type="search" placeholder="Search a term or abbreviation…" value={query} onChange={event => { setQuery(event.target.value); setLetter('All'); }} autoComplete="off" spellCheck="false" />{query ? <button className="clear-search" aria-label="Clear search" onClick={() => { setQuery(''); searchRef.current?.focus(); }}><X size={17} /></button> : <kbd>Ctrl K</kbd>}</div></div>
              <div className="alphabet" role="group" aria-label="Filter by first letter"><button className={letter === 'All' ? 'selected' : ''} onClick={() => setLetter('All')} aria-pressed={letter === 'All'}>All</button><span className="alphabet-divider" />{letters.map(item => <button key={item} disabled={!availableLetters.has(item)} className={letter === item ? 'selected' : ''} aria-pressed={letter === item} onClick={() => setLetter(item)}>{item}</button>)}</div>
              <div className="result-caption" aria-live="polite">{query || category !== 'All' || letter !== 'All' ? `${filtered.length} ${filtered.length === 1 ? 'term' : 'terms'} found${query ? ` for “${query}”` : ''}` : 'A world of ideas, one term at a time.'}<span>Click a term to get a little clarity <ArrowDownAZ size={13} /></span></div></>}
              {filtered.length ? <div className="term-groups">{groups.map(group => <section className="term-group" key={group.key}><h3 className="letter-heading">{group.key}<span /></h3><div>{group.items.map(item => <div className={`term-row ${visited.includes(item.id) ? 'is-opened' : ''}`} key={item.id} data-term-id={item.id}><a href={termHref(item.id, view)} className="term-link"><span className="term-name">{item.name}{item.abbreviation && <span className="abbreviation">{item.abbreviation}</span>}</span>{visited.includes(item.id) && <span className="opened-label"><Check size={12} />Opened</span>}<CategoryBadge category={item.category} /><ArrowUpRight className="row-arrow" size={18} /></a><button className={`bookmark-button ${saved.includes(item.id) ? 'is-saved' : ''}`} onClick={() => toggleSaved(item.id)} aria-label={`${saved.includes(item.id) ? 'Unsave' : 'Save'} ${item.name}`} aria-pressed={saved.includes(item.id)}><Bookmark size={17} fill={saved.includes(item.id) ? 'currentColor' : 'none'} /></button></div>)}</div></section>)}</div> : view === 'random' && scopedVisited.length < setTerms.length ? <div className="empty-state"><Shuffle size={32} /><h3>Your next ten are one click away.</h3><p>Click Shuffle 10 terms above to choose a set of unopened terms.</p></div> : view === 'random' ? <div className="empty-state"><Check size={32} /><h3>You’ve opened every term.</h3><p>Reset clicked terms to make this library available for another round.</p><button className="primary-button" onClick={() => { resetVisited(); }}><RotateCcw size={16} />Reset progress</button></div> : <div className="empty-state">{view === 'saved' && !scopedSaved.length ? <Bookmark size={32} /> : view === 'recent' && !scopedRecent.length ? <Clock3 size={32} /> : <Search size={32} />}<h3>{view === 'saved' && !scopedSaved.length ? 'Keep your favorite ideas close.' : view === 'recent' && !scopedRecent.length ? 'Your curiosity starts here.' : 'No terms found.'}</h3><p>{view === 'saved' && !scopedSaved.length ? 'Click the bookmark beside any term to save it here.' : view === 'recent' && !scopedRecent.length ? 'Open a term and it will appear here for next time.' : 'Try a different word, abbreviation, or subject.'}</p><button className="primary-button" onClick={() => navigate('library')}>{query || category !== 'All' || letter !== 'All' ? 'Reset filters' : 'Explore the glossary'}<ArrowRight size={16} /></button></div>}
            </section>
            <footer className="page-footer"><span className="footer-brand">AI Terms</span><span>{currentSet.name} · Four subjects. A little clearer.</span><span>Made for curious minds.</span></footer>
          </>}
        </div>
      </main>
    </div>
    {notice && <div className="storage-notice" role="status">{notice}<button aria-label="Dismiss notification" onClick={() => setNotice('')}><X size={17} /></button></div>}
  </div>;
}
