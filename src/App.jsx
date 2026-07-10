import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Search, Menu, X, ArrowRight, ChevronDown, MapPin, Shield, FlaskConical, BookOpen, Gamepad2, Check, RotateCcw } from 'lucide-react'
import { characters, enemies, walkthroughs, collectibles, storyGames, scienceEntries, timeline, factions } from './data/archive'
import { CharacterPortrait, EnemyPortrait, CollectibleArt, FungalDiagram } from './components/ArchiveArt'
import MiniGames from './components/MiniGames'
import BookOpening from './components/BookOpening'

const routes = [
  ['home','Front cover'],['stories','The story'],['characters','Characters'],['enemies','Enemies'],
  ['guides','Walkthroughs'],['science','The science'],['collectibles','Collectibles'],['arcade','Arcade'],
]
const getRoute = () => location.hash.replace(/^#\/?/, '').split('/')[0] || 'home'

function useSaved(key, initial) {
  const [value,setValue] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial } })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* private mode */ } },[key,value])
  return [value,setValue]
}

function App() {
  const [archiveOpen,setArchiveOpen] = useState(false)
  const [page,setPage] = useState(getRoute)
  const [menu,setMenu] = useState(false)
  const [search,setSearch] = useState(false)
  useEffect(() => { const onHash=()=>setPage(getRoute()); addEventListener('hashchange',onHash); return()=>removeEventListener('hashchange',onHash) },[])
  useEffect(() => { const onKey=e=>{ if ((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();setSearch(true)} if(e.key==='Escape'){setSearch(false);setMenu(false)} }; addEventListener('keydown',onKey); return()=>removeEventListener('keydown',onKey) },[])
  const go = r => { location.hash=`/${r}`; setMenu(false); scrollTo({top:0,behavior:'smooth'}) }
  const Current = {home:Home,stories:Stories,characters:Characters,enemies:Enemies,guides:Guides,science:Science,collectibles:Collectibles,arcade:Arcade}[page] || Home
  if (!archiveOpen) return <BookOpening onOpen={()=>setArchiveOpen(true)}/>
  return <div className="site-shell site-shell--open">
    <a className="skip" href="#main">Skip to content</a>
    <header className="masthead">
      <button className="brand" onClick={()=>go('home')} aria-label="Go to front cover"><span className="brand-mark">L//L</span><span><b>LOOK FOR<br/>THE LIGHT</b><small>UNOFFICIAL FAN ARCHIVE</small></span></button>
      <nav className="nav-desktop" aria-label="Main navigation">{routes.map(([r,label],i)=><button key={r} className={page===r?'active':''} onClick={()=>go(r)}><i>{String(i+1).padStart(2,'0')}</i>{label}</button>)}</nav>
      <button className="icon-btn search-btn" onClick={()=>setSearch(true)} aria-label="Search archive"><Search/><span>CTRL K</span></button>
      <button className="icon-btn menu-btn" onClick={()=>setMenu(!menu)} aria-label="Open navigation">{menu?<X/>:<Menu/>}</button>
    </header>
    {menu && <nav className="mobile-drawer">{routes.map(([r,label],i)=><button key={r} onClick={()=>go(r)}><span>ISSUE {String(i+1).padStart(2,'0')}</span>{label}<ArrowRight/></button>)}</nav>}
    <main id="main" key={page}><Current go={go}/></main>
    <footer><div className="footer-mark">L//L</div><p>An unofficial, non-commercial fan project celebrating Naughty Dog’s game series. The Last of Us and its characters belong to their respective rights holders.</p><button onClick={()=>go('home')}>BACK TO COVER ↑</button></footer>
    {search && <SearchPanel close={()=>setSearch(false)} go={go}/>} 
  </div>
}

function Kicker({children}) { return <div className="kicker"><span>///</span>{children}</div> }
function PageHead({issue,title,dek}) { return <section className="page-head ink"><div><Kicker>ISSUE {issue}</Kicker><h1>{title}</h1></div><p>{dek}</p></section> }
function SectionTitle({kicker,title,action}) { return <div className="section-title"><div><Kicker>{kicker}</Kicker><h2>{title}</h2></div>{action}</div> }

function Home({go}) {
  return <>
    <section className="hero">
      <div className="hero-copy"><Kicker>AN INTERACTIVE LOVE LETTER</Kicker><h1>ENDURE.<br/><em>SURVIVE.</em><br/>REMEMBER.</h1><p>A field archive about the people, choices and strange beauty that made <i>The Last of Us</i> unforgettable.</p><div className="hero-actions"><button className="primary" onClick={()=>go('stories')}>OPEN THE ARCHIVE <ArrowRight/></button><button className="text-link" onClick={()=>go('arcade')}><Gamepad2/> PLAY THE ARCADE</button></div></div>
      <div className="hero-visual painted-hero" style={{'--hero-art': `url(${import.meta.env.BASE_URL}art/hero-joel-ellie-watercolour.png)`}} aria-label="Original charcoal and watercolour illustration of Joel and Ellie crossing an overgrown city"><span className="scribble">Every path<br/>leaves a mark.</span><small>ORIGINAL CHARCOAL &amp; WATERCOLOUR • 2026</small></div>
      <div className="hero-stamp">ISSUE<br/><b>01</b><span>THE<br/>SURVIVORS</span></div>
    </section>
    <section className="stat-strip"><div><b>{characters.length}</b><span>CHARACTER FILES</span></div><div><b>{enemies.length}</b><span>THREAT REPORTS</span></div><div><b>{(collectibles.cards?.length||0)+(collectibles.coins?.length||0)+(collectibles.comics?.length||0)}</b><span>COLLECTIBLES</span></div><div><b>3</b><span>MINI-GAMES</span></div></section>
    <section className="home-section"><SectionTitle kicker="START READING" title="Choose your path"/><div className="cover-grid">{[
      ['stories','01','The story','Two games. One wound that never quite closes.','rust'],['characters','02','The people','Heroes, monsters, and everyone in between.','gold'],['science','03','The infection','Canon meets mycology in the field lab.','moss'],['collectibles','04','The archive','Cards, comics and coins—catalogued.','blue']
    ].map(([r,n,t,d,c])=><button className={`issue-cover ${c}`} key={r} onClick={()=>go(r)}><span>ISSUE {n}</span><div className="cover-art"><i/><b/></div><h3>{t}</h3><p>{d}</p><ArrowRight/></button>)}</div></section>
    <section className="manifesto"><span className="big-quote">“</span><p>It is not the infected that make this world compelling. It is the terrible, tender question underneath every choice:</p><h2>WHAT WOULD LOVE<br/>MAKE YOU DO?</h2><div className="tape">A FAN'S FIELD NOTE</div></section>
    <section className="home-section"><SectionTitle kicker="FIELD NOTES" title="Why it stays with us"/><div className="essay-grid"><article><b>01</b><h3>Play changes empathy</h3><p>The series makes protection, violence and consequence physical. You do not simply watch a bond form—you carry it through danger.</p></article><article><b>02</b><h3>Perspective is the point</h3><p>Part II weaponises the player's assumptions, then makes space for a second truth without erasing the first.</p></article><article><b>03</b><h3>Beauty after us</h3><p>Fern-filled offices and flooded streets turn collapse into visual poetry: nature is not cruel or kind. It simply continues.</p></article></div></section>
  </>
}

function Stories() {
  const [active,setActive]=useState(0); const [spoilers,setSpoilers]=useState(false); const game=storyGames[active]||storyGames[0]
  return <><PageHead issue="02" title="THE STORY" dek="A spoiler-conscious chronicle of loss, loyalty and the price of choosing one life over the world."/><div className="tab-bar">{storyGames.map((g,i)=><button className={active===i?'active':''} onClick={()=>setActive(i)} key={g.title}>{g.title}</button>)}</div><section className="story-layout"><aside><span>FILE / {String(active+1).padStart(2,'0')}</span><h2>{game.title}</h2><dl><dt>SETTING</dt><dd>{game.setting||game.year}</dd><dt>FOCUS</dt><dd>{game.focus||game.themes?.join(' / ')}</dd></dl></aside><article className="story-copy"><Kicker>CASE FILE</Kicker><h2>{game.subtitle||game.title}</h2><p className="lead">{game.premise||game.summary}</p><button className="spoiler-switch" onClick={()=>setSpoilers(!spoilers)}><span className={spoilers?'on':''}/>{spoilers?'HIDE':'REVEAL'} FULL STORY SPOILERS</button><div className={spoilers?'spoiler open':'spoiler'}><p>{game.synopsis||game.fullStory}</p></div><h3>What it is really about</h3><div className="theme-chips">{(game.themes||[]).map(t=><span key={t}>{t}</span>)}</div><p>{game.analysis||game.legacy}</p></article></section><Timeline/></>
}
function Timeline(){return <section className="timeline"><SectionTitle kicker="CHRONOLOGY" title="The world, before & after"/><div className="timeline-track">{timeline.map((e,i)=><article key={i}><b>{e.year}</b><span/><h3>{e.title||e.event}</h3><p>{e.description||e.detail}</p></article>)}</div></section>}

function Characters(){const [q,setQ]=useState('');const [game,setGame]=useState('All');const [selected,setSelected]=useState(null);const list=characters.filter(c=>(game==='All'||c.game?.includes(game))&&(c.name+c.role+c.affiliation).toLowerCase().includes(q.toLowerCase()));return <><PageHead issue="03" title="THE PEOPLE" dek="Survivors, soldiers, smugglers and seekers. Every file is a life shaped by the outbreak."/><Filters q={q} setQ={setQ} value={game} setValue={setGame} choices={['All','Part I','Left Behind','Part II']}/><section className="profile-grid">{list.map(c=><button className="profile-card" key={c.id} onClick={()=>setSelected(c)}><CharacterPortrait character={c}/><div><span>{c.affiliation||c.game}</span><h2>{c.name}</h2><p>{c.role}</p><b>OPEN DOSSIER <ArrowRight/></b></div></button>)}</section>{!list.length&&<Empty/>}{selected&&<ProfileModal item={selected} close={()=>setSelected(null)} type="character"/>}</>}
function Enemies(){const [q,setQ]=useState('');const [cat,setCat]=useState('All');const [selected,setSelected]=useState(null);const cats=['All',...new Set(enemies.map(e=>e.category))];const list=enemies.filter(e=>(cat==='All'||e.category===cat)&&(e.name+e.lore).toLowerCase().includes(q.toLowerCase()));return <><PageHead issue="04" title="THREAT INDEX" dek="Know what hunts you. Read the behaviour, recognise the warning signs, plan the encounter."/><Filters q={q} setQ={setQ} value={cat} setValue={setCat} choices={cats}/><section className="profile-grid enemy-grid">{list.map(e=><button className="profile-card" key={e.id} onClick={()=>setSelected(e)}><EnemyPortrait enemy={e}/><div><span>{e.category} / THREAT {e.threat}</span><h2>{e.name}</h2><p>{e.behavior}</p><b>READ FIELD NOTE <ArrowRight/></b></div></button>)}</section>{selected&&<ProfileModal item={selected} close={()=>setSelected(null)} type="enemy"/>}</>}
function Filters({q,setQ,value,setValue,choices}){return <div className="filters"><label><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search the archive…"/></label><div>{choices.map(c=><button className={value===c?'active':''} onClick={()=>setValue(c)} key={c}>{c}</button>)}</div></div>}
function ProfileModal({item,close,type}) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const titleId = `dossier-${item.id || item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = event => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
        return
      }
      if (event.key !== 'Tab') return

      const focusable = dialogRef.current?.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [close])

  const content = (
    <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && close()}>
      <article
        ref={dialogRef}
        className="dossier"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button ref={closeRef} className="modal-close" onClick={close} aria-label={`Close ${item.name} dossier`}>
          <X aria-hidden="true"/><span>Close</span>
        </button>
        <div className="dossier-art">{type === 'character' ? <CharacterPortrait character={item}/> : <EnemyPortrait enemy={item}/>}</div>
        <div className="dossier-copy">
          <Kicker>{type === 'character' ? 'CHARACTER DOSSIER' : 'FIELD THREAT REPORT'}</Kicker>
          <h1 id={titleId}>{item.name}</h1>
          <p className="lead">{item.summary || item.lore}</p>
          {item.arc && <><h3>Arc</h3><p>{item.arc}</p></>}
          <h3>{type === 'character' ? 'Traits & connections' : 'Survival tactics'}</h3>
          <ul>{(type === 'character' ? [...(item.traits || []), ...(item.relationships || [])] : item.tactics || []).map((entry,index) => <li key={index}>{typeof entry === 'string' ? entry : entry.name || entry.relationship}</li>)}</ul>
          <div className="dossier-meta"><span>{item.game || item.firstSeen}</span><span>{item.status || `THREAT ${item.threat}`}</span></div>
        </div>
      </article>
    </div>
  )

  return createPortal(content, document.body)
}

function Guides(){const keys=Object.keys(walkthroughs);const [key,setKey]=useState(keys[0]);const [open,setOpen]=useState(0);const guide=walkthroughs[key];return <><PageHead issue="05" title="WALKTHROUGHS" dek="Chapter-by-chapter route notes with objectives, survival advice and collectible callouts."/><div className="guide-switch">{keys.map(k=><button className={k===key?'active':''} onClick={()=>{setKey(k);setOpen(0)}} key={k}>{walkthroughs[k].title}</button>)}</div><section className="guide"><div className="guide-intro"><BookOpen/><div><Kicker>ROUTE BOOK</Kicker><h2>{guide.title}</h2><p>{guide.intro}</p></div></div><div className="chapters">{guide.chapters.map((ch,i)=><article className={open===i?'open':''} key={ch.id||ch.title}><button onClick={()=>setOpen(open===i?-1:i)}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{ch.title}</h3><p><MapPin/> {ch.location}</p></div><ChevronDown/></button><div className="chapter-body"><p>{ch.overview}</p><div><section><h4>OBJECTIVES</h4><ol>{ch.objectives?.map((x,j)=><li key={j}>{x}</li>)}</ol></section><section><h4>FIELD TIPS</h4><ul>{ch.tips?.map((x,j)=><li key={j}>{x}</li>)}</ul></section></div><aside><b>COLLECTIBLE PULSE</b>{ch.collectibles}</aside></div></article>)}</div></section></>}

function Science(){const [active,setActive]=useState(0);const item=scienceEntries[active]||{};return <><PageHead issue="06" title="THE FICTIONAL SCIENCE" dek="What the games say, what real mycology tells us, and where brilliant speculative fiction joins the two."/><section className="lab-hero"><div><FlaskConical/><Kicker>FEDRA MYCOLOGY UNIT / DECLASSIFIED</Kicker><h2>CORDYCEPS<br/>BRAIN INFECTION</h2><p>This archive discusses a fictional pandemic. Real cordyceps fungi infect invertebrates—not humans—and the game’s condition is not a real diagnosis.</p></div><FungalDiagram/></section><section className="science-layout"><nav>{scienceEntries.map((e,i)=><button className={i===active?'active':''} onClick={()=>setActive(i)} key={e.id||e.title}><span>{String(i+1).padStart(2,'0')}</span>{e.title}<ArrowRight/></button>)}</nav><article><Kicker>LAB NOTE {String(active+1).padStart(2,'0')}</Kicker><h2>{item.title}</h2><p className="lead">{item.summary||item.canon}</p><h3>In game canon</h3><p>{item.canon}</p><h3>Reality check</h3><p>{item.reality||item.realWorld}</p><div className="canon-note"><Shield/><p><b>FICTION / FACT DIVIDE</b><br/>{item.verdict||item.note||'A plausible storytelling device, not a prediction or medical claim.'}</p></div></article></section><section className="factions"><SectionTitle kicker="POWER MAP" title="Who controls what remains"/><div>{factions.map(f=><article key={f.name}><span style={{background:f.color}}/><h3>{f.name}</h3><p>{f.summary||f.description}</p><small>{f.ideology||f.base}</small></article>)}</div></section></>}

function Collectibles(){const tabs=[['comics','Ellie’s comics'],['cards','Trading cards'],['coins','Abby’s coins']];const [tab,setTab]=useState('comics');const [q,setQ]=useState('');const [found,setFound]=useSaved('ll-found',[]);const list=(collectibles[tab]||[]).filter(x=>(x.name+x.chapter+x.location).toLowerCase().includes(q.toLowerCase()));const toggle=id=>setFound(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]);return <><PageHead issue="07" title="THE COLLECTIBLES" dek="A visual checklist for every dog-eared comic, superhero card and state coin tucked into the world."/><div className="collection-tabs">{tabs.map(([id,label])=><button className={tab===id?'active':''} onClick={()=>setTab(id)} key={id}>{label}<b>{collectibles[id]?.length||0}</b></button>)}</div><div className="collection-tools"><label><Search/><input placeholder="Filter by name or location…" value={q} onChange={e=>setQ(e.target.value)}/></label><span>{found.length} FOUND</span><button onClick={()=>setFound([])}><RotateCcw/> RESET</button></div><section className="collection-grid">{list.map((item,i)=>{const id=`${tab}-${item.name}`;const done=found.includes(id);return <article className={done?'found':''} key={id}><CollectibleArt type={tab} item={item} index={i}/><div><span>{item.chapter}</span><h3>{item.name}</h3><p>{item.location}</p>{item.hint&&<small>{item.hint}</small>}<button onClick={()=>toggle(id)}>{done?<><Check/> FOUND</>:<><span/> MARK FOUND</>}</button></div></article>})}</section></>}
function Arcade(){return <><PageHead issue="08" title="THE ARCADE" dek="Three quick field exercises. Built for thumbs, mouse and keyboard—no loading screen required."/><MiniGames/></>}

function SearchPanel({close,go}){const [q,setQ]=useState('');const results=useMemo(()=>{if(!q.trim())return[];const s=q.toLowerCase();return [...characters.map(x=>({...x,type:'Character',route:'characters'})),...enemies.map(x=>({...x,type:'Enemy',route:'enemies'})),...scienceEntries.map(x=>({...x,type:'Science',route:'science'}))].filter(x=>(x.name||x.title||'').toLowerCase().includes(s)).slice(0,8)},[q]);return <div className="search-overlay"><div className="search-panel"><div><Search/><input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Search people, threats, science…"/><button onClick={close}><X/></button></div>{q?<section>{results.length?results.map((r,i)=><button key={i} onClick={()=>{go(r.route);close()}}><span>{r.type}</span><b>{r.name||r.title}</b><ArrowRight/></button>):<Empty/>}</section>:<p>TRY “ELLIE”, “CLICKER” OR “IMMUNITY”</p>}</div></div>}
function Empty(){return <div className="empty"><Search/><h3>No field notes found</h3><p>Try a wider search term.</p></div>}

export default App
