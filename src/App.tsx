import { useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'
import { Backdrop, Garden } from './Scenery'
import { profile, projects, quests } from './content'

const tabs = [
  { id: 'quests', label: 'Quest Log', action: 'Start Game', hint: 'Work experience', icon: 'sword' },
  { id: 'projects', label: 'Side Quests', action: 'Side Quests', hint: 'Personal projects', icon: 'game' },
  { id: 'about', label: 'About Me', action: 'About Me', hint: 'Player profile', icon: 'heart' },
] as const
type View = 'home' | typeof tabs[number]['id']

function viewFromHash(): View {
  return tabs.find(tab => `#${tab.id}` === window.location.hash)?.id ?? 'home'
}

const keyClass = 'grid min-h-11 min-w-11 place-items-center border border-[#b97c9e] bg-[#fff2f7] px-2 font-pixel text-berry hover:bg-[#f9d7e6] disabled:opacity-45'
const linkClass = 'inline-flex min-h-9 items-center gap-1.5 border border-[#b97c9e] bg-[#fff2f7] px-2.5 font-pixel text-sm text-berry no-underline hover:bg-[#f9d7e6]'

export default function App() {
  const [view, setView] = useState<View>(viewFromHash)
  const [page, setPage] = useState(0)
  const [selected, setSelected] = useState(0)
  const menuItems = useRef<(HTMLButtonElement | null)[]>([])
  const panelHeading = useRef<HTMLHeadingElement>(null)
  const focusAfterNavigation = useRef(false)

  useEffect(() => {
    const sync = () => {
      focusAfterNavigation.current = true
      setPage(0)
      setView(viewFromHash())
    }
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  useEffect(() => {
    if (!focusAfterNavigation.current) return
    focusAfterNavigation.current = false
    if (view === 'home') menuItems.current[selected]?.focus({ preventScroll: true })
    else panelHeading.current?.focus({ preventScroll: true })
  }, [view, selected])

  const count = view === 'quests' ? quests.length : view === 'projects' ? projects.length : 1

  const navigate = useCallback((next: View) => {
    if (next === view) return
    focusAfterNavigation.current = true
    window.history.pushState(null, '', next === 'home' ? `${window.location.pathname}${window.location.search}` : `#${next}`)
    setPage(0)
    setView(next)
  }, [view])

  useEffect(() => {
    const handleKeys = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable]')) return
      if (view !== 'home') {
        if (event.key === 'Escape' || event.key === 'Backspace') {
          event.preventDefault()
          navigate('home')
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          if (event.repeat) return
          const step = event.key === 'ArrowRight' ? 1 : -1
          setPage(n => Math.min(count - 1, Math.max(0, n + step)))
        }
        return
      }
      if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      const index = menuItems.current.indexOf(document.activeElement as HTMLButtonElement)
      const next = index < 0 ? selected : (index + step + tabs.length) % tabs.length
      menuItems.current[next]?.focus()
    }
    window.addEventListener('keydown', handleKeys)
    return () => window.removeEventListener('keydown', handleKeys)
  }, [count, navigate, selected, view])

  const active = tabs.find(tab => tab.id === view)
  const quest = quests[page] ?? quests[0]
  const project = projects[page] ?? projects[0]

  return <main className="relative isolate grid h-dvh grid-rows-[minmax(0,1fr)_auto] overflow-hidden bg-[linear-gradient(150deg,#d997be_0%,#f4bad4_34%,#fce4e6_72%,#f6cedd_100%)] px-6 py-3 sm:px-10 md:py-5">
    <Backdrop />
    <Garden catControls={view === 'home'} />
    <div aria-hidden="true" className="pointer-events-none absolute inset-2 border border-[#97567e]/55 sm:inset-3">
      {['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'].map(position => <span key={position} className={`absolute size-3 border-[#843963] ${position}`} />)}
    </div>
    <div className="relative grid min-h-0 md:grid-cols-2">
      <div className={`flex min-h-0 min-w-0 items-end justify-center px-1 md:col-start-2 md:items-center md:px-4 lg:px-8 ${view === 'home' ? 'max-md:pt-[clamp(0px,calc(100dvh-540px),12rem)]' : 'max-md:pt-[clamp(0px,calc(100dvh-660px),8rem)]'}`}>
        <div className="flex w-full max-w-[540px] min-h-0 max-h-full flex-col">
        <div className="min-h-0 max-h-full overflow-y-auto overscroll-contain p-1.5 [scrollbar-width:none]">
        {view === 'home' ? <section aria-labelledby="game-title">
          <h1 id="game-title" className="font-pixel text-[clamp(3rem,10vw,5.7rem)] leading-[.92] font-bold tracking-[-.065em] text-[#522344] [text-shadow:3px_3px_0_#fce2ed,5px_5px_0_#cf7ca6] md:text-[clamp(3.65rem,7.1vw,7.2rem)]">VY<span className="text-[#a02b61]">-SWE</span></h1>
          <p className="mt-2 text-sm text-[#633d58] md:mt-4 md:text-base [@media(max-height:520px)]:mt-1"><strong className="text-[#522344]">{profile.name}</strong> <span aria-hidden="true">/</span> {profile.tagline}</p>
          <nav aria-label="Start menu" className="mt-4 grid gap-2 border-2 border-[#8f4b75] bg-[#fff2f6] p-2 shadow-[4px_4px_0_#b36b94] md:mt-7 md:p-3 [@media(max-height:520px)]:mt-2 [@media(max-height:520px)]:gap-1 [@media(max-height:520px)]:p-1.5">
            <div className="px-1 py-0.5 font-pixel text-sm tracking-wider text-[#7e2c57]">✦ MAIN MENU</div>
            {tabs.map((tab, index) => <button key={tab.id} ref={element => { menuItems.current[index] = element }} onFocus={() => setSelected(index)} onMouseEnter={() => setSelected(index)} onClick={() => { setSelected(index); navigate(tab.id) }} className={`grid min-h-11 w-full grid-cols-[18px_1fr_auto] items-center gap-2 border px-2.5 text-left transition-colors focus-visible:outline-[#522344] md:min-h-14 md:gap-3 md:px-3 [@media(max-height:520px)]:min-h-11 ${selected === index ? 'border-[#71234c] bg-[#9c2e61] text-white shadow-[2px_2px_0_#71234c]' : 'border-[#ebc0d5] bg-[#fff9fa] text-[#693352]'}`}>
              <Icon name={selected === index ? 'arrow' : tab.icon} size={15} /><span className="font-pixel text-xl leading-none font-bold md:text-2xl">{tab.action}</span><span className="text-right text-sm max-[355px]:hidden">{tab.hint}</span>
            </button>)}
          </nav>
          <div className="mt-3 flex items-center justify-between gap-3 [@media(max-height:520px)]:mt-1.5">
            <p className="hidden items-center gap-2 font-pixel text-sm text-[#693352] md:flex [@media(max-height:520px)]:hidden"><span className="border border-[#be80a2] bg-[#fff1f6] px-1.5">↑ ↓</span> Move <span className="ml-2 border border-[#be80a2] bg-[#fff1f6] px-1.5">Enter</span> Select</p>
            <ul aria-label="Quick links" className="ml-auto flex gap-2">{profile.links.filter(link => link.label === 'Resume' || link.label === 'LinkedIn').map(link => <li key={link.label}><a className="inline-flex min-h-8 items-center border-2 border-[#8f4b75] bg-[#fff2f6] px-2.5 font-pixel text-sm font-bold text-berry no-underline shadow-[2px_2px_0_#b36b94] hover:bg-[#f9d7e6]" href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a></li>)}</ul>
          </div>
        </section> : <section aria-labelledby="screen-title" className="border-2 border-[#8f4b75] bg-[#fff5f8] p-3 shadow-[4px_4px_0_#b36b94] sm:p-5 [@media(max-height:520px)]:p-2">
          <div className="flex flex-wrap items-center justify-between gap-1 border-b border-[#e7b7ce] pb-2">
            <button onClick={() => navigate('home')} className={`${keyClass} gap-1.5 !flex`}>← Main Menu</button>
            <span className="font-pixel text-sm text-[#7e2c57]">{view === 'quests' ? 'MAIN STORY' : view === 'projects' ? 'ADVENTURES' : 'PLAYER PROFILE'}</span>
          </div>
          <h1 ref={panelHeading} id="screen-title" tabIndex={-1} className="mt-2 font-pixel text-4xl leading-none font-bold focus-visible:outline-2 focus-visible:outline-berry sm:text-5xl">{active?.label}</h1>
          <div aria-live="polite" className="mt-3 border border-[#e7b7ce] bg-[#fffcfa] p-3 sm:p-4">
            {view === 'quests' && <article>
              <div className="flex items-center gap-2">
                <span className={`grid size-9 shrink-0 place-items-center border ${quest.colors}`}><Icon name={quest.icon} size={18} /></span>
                <span className="font-pixel text-sm text-berry">{quest.type}</span>
              </div>
              <h2 className="mt-2 font-pixel text-2xl leading-none font-bold sm:text-3xl">{quest.role}</h2>
              <p className="mt-1 text-sm font-semibold text-berry">{quest.company} <span className="font-normal text-muted">· {quest.time}</span></p>
              <ul className="mt-2 grid gap-1.5 text-sm leading-snug text-muted">{quest.details.map(item => <li key={item} className="flex gap-2"><span aria-hidden="true" className="mt-[.45em] size-1.5 shrink-0 bg-berry" />{item}</li>)}</ul>
              <ul aria-label="Tools and skills" className="mt-2 flex flex-wrap gap-1.5">{quest.skills.map(skill => <li key={skill} className="border border-line bg-[#fff1f6] px-2 py-0.5 text-sm text-[#873557]">{skill}</li>)}</ul>
            </article>}
            {view === 'projects' && <article>
              <span className="grid size-9 place-items-center border border-line bg-[#f9dce9] text-berry"><Icon name={project.icon} /></span>
              <h2 className="mt-2 font-pixel text-3xl leading-none font-bold">{project.title}</h2>
              {project.time && <p className="mt-1 text-sm text-muted">{project.time}</p>}
              <p className="mt-2 text-sm text-muted">{project.text}</p>
              <p className="mt-3 text-sm font-bold text-berry">{project.tools}</p>
              {project.link && <a className={`${linkClass} mt-3`} href={project.link.href} target="_blank" rel="noreferrer">{project.link.label} →</a>}
            </article>}
            {view === 'about' && <article>
              <h2 className="font-pixel text-3xl leading-none font-bold">Hi, I’m {profile.name}.</h2>
              {profile.about.map(text => <p key={text} className="mt-2 text-sm leading-relaxed text-muted">{text}</p>)}
              <h3 className="mt-3 font-pixel text-xl text-berry">Skill Tree</h3>
              <ul aria-label="Skills" className="mt-1 flex flex-wrap gap-1.5">{profile.skills.map(skill => <li key={skill} className="border border-line bg-[#fff1f6] px-2 py-0.5 text-sm text-[#873557]">{skill}</li>)}</ul>
              <h3 className="mt-3 font-pixel text-xl text-berry">Training Grounds</h3>
              <p className="text-sm text-muted"><span className="font-semibold text-ink">{profile.education.school}</span> · {profile.education.degree}</p>
              <ul aria-label="Links" className="mt-3 flex flex-wrap gap-2">{profile.links.map(link => <li key={link.label}><a className={linkClass} href={link.href} {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{link.label}</a></li>)}</ul>
            </article>}
          </div>
          {count > 1 && <div className="mt-3 flex items-center justify-between gap-2 font-pixel text-base text-[#7e2c57]"><button className={keyClass} onClick={() => setPage(n => Math.max(0, n - 1))} disabled={page === 0}>← Prev</button><span aria-live="polite">{page + 1} / {count}</span><button className={keyClass} onClick={() => setPage(n => Math.min(count - 1, n + 1))} disabled={page === count - 1}>Next →</button></div>}
        </section>}
        </div>
        {view !== 'home' && <p className="mt-1.5 hidden shrink-0 px-1.5 items-center gap-2 font-pixel text-sm text-[#693352] md:flex [@media(max-height:520px)]:hidden">{count > 1 && <><span className="border border-[#be80a2] bg-[#fff1f6] px-1.5">← →</span> Browse</>}<span className={`${count > 1 ? 'ml-2 ' : ''}border border-[#be80a2] bg-[#fff1f6] px-1.5`}>Backspace</span> Back</p>}
        </div>
      </div>
    </div>
    <footer className="relative mt-2 flex items-center justify-between gap-2 font-pixel text-sm text-[#693352] sm:text-base">
      <span className="flex min-h-11 items-center">✦&nbsp;<span className="font-sans">©</span>&nbsp;{new Date().getFullYear()} {profile.name}</span>
    </footer>
  </main>
}
