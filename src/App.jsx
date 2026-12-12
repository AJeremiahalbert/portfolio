import { lazy, Suspense, useEffect, useState } from 'react'
import { skills, logoOf, projects, milestones, learning, socials } from './data.js'
import { icons, previews } from './art.js'

const Keyboard3D = lazy(() => import('./Keyboard3D.jsx'))

function useDark() {
  const read = () => {
    const t = document.documentElement.dataset.theme
    return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  }
  const [dark, setDark] = useState(read)
  useEffect(() => {
    const update = () => setDark(read())
    const mo = new MutationObserver(update)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const mq = matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', update)
    return () => { mo.disconnect(); mq.removeEventListener('change', update) }
  }, [])
  return dark
}

function useReducedMotion() {
  const [r, setR] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const f = () => setR(mq.matches)
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [])
  return r
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch { return false }
}

// Flat keyboard, used while the 3D one loads and wherever WebGL is unavailable.
function FlatKeys({ selected, onSelect }) {
  return (
    <div className="keys">
      {skills.map((s, i) => (
        <button key={s.name} type="button" id={`key-${i}`} className={`key${selected === i ? ' on' : ''}${s.mono ? ' mono' : ''}`}
          onClick={() => onSelect(i)} onMouseEnter={() => matchMedia('(hover:hover)').matches && onSelect(i)}>
          <img src={s.logo} alt="" /><span>{s.name}</span>
        </button>
      ))}
    </div>
  )
}

function Skills({ dark, still }) {
  const [selected, setSelected] = useState(0)
  const [touched, setTouched] = useState(false)
  const [webgl] = useState(hasWebGL)
  const pick = i => { setTouched(true); setSelected(i) }

  // Until someone presses a key, the keyboard demonstrates itself by cycling through the skills.
  useEffect(() => {
    if (touched || still) return
    const t = setInterval(() => setSelected(i => (i + 1) % skills.length), 2600)
    return () => clearInterval(t)
  }, [touched, still])

  const s = skills[selected]
  return (
    <div className="kb fade" style={{ animationDelay: '.2s' }}>
      <div className="screen" aria-live="polite">
        <small><span>skills.press()</span><span>{webgl ? 'drag your mouse · press a key' : `${skills.length} skills`}</span></small>
        <b>{s.name}</b><span>{s.desc}</span>
      </div>
      {webgl ? (
        <>
          <div className="stage">
            <Suspense fallback={<FlatKeys selected={selected} onSelect={pick} />}>
              <Keyboard3D selected={selected} onSelect={pick} dark={dark} still={still} />
            </Suspense>
          </div>
          <div className="sr">
            {skills.map((k, i) => <button key={k.name} type="button" onClick={() => pick(i)}>{k.name}</button>)}
          </div>
        </>
      ) : <FlatKeys selected={selected} onSelect={pick} />}
    </div>
  )
}

const Svg = ({ html, className }) => <span className={className} dangerouslySetInnerHTML={{ __html: html }} />

function Tag({ name }) {
  const s = logoOf[name]
  return <span>{s && <img src={s.logo} alt="" className={s.mono ? 'mono' : ''} />}{name}</span>
}

const Row = ([t, b, s]) => <li key={b}><time>{t}</time><div><b>{b}</b><span>{s}</span></div></li>

export default function App() {
  const dark = useDark()
  const still = useReducedMotion()
  return (
    <>
      <header className="hero band" id="home">
        <div className="wrap">
          <div>
            <div className="who fade">
              <img className="av" src="avatar.jpg" alt="Jeremiah Albert" width="128" height="128" />
              <div><b>Jeremiah Albert</b><span><i />Open to opportunities</span></div>
            </div>
            <h1 className="fade" style={{ animationDelay: '.08s' }}>Software engineer building <span>reliable backends.</span></h1>
            <p className="fade" style={{ animationDelay: '.16s' }}>Computer Science student at the University of Lagos. I work with Python, JavaScript and TypeScript, and I ship real projects, from hackathon builds to deployed web apps.</p>
            <div className="ctas fade" style={{ animationDelay: '.24s' }}>
              <a className="btn p" href="#work">View my work</a>
              <a className="btn g" href="#connect">Let's connect</a>
            </div>
          </div>
          <Skills dark={dark} still={still} />
        </div>
      </header>

      <section className="band about" id="about">
        <div className="wrap">
          <figure><img src="portrait.jpg" alt="Jeremiah Albert standing outdoors in a navy polo shirt" width="800" height="1000" loading="lazy" /></figure>
          <div className="txt">
            <h2>About</h2>
            <p>I'm a Computer Science student at the University of Lagos and a Software Engineer with a strong interest in backend development and building reliable, scalable software solutions.</p>
            <p>I work with Python, JavaScript, and TypeScript, and I'm passionate about problem-solving, software architecture, and creating technology that addresses real-world challenges.</p>
            <p>Through personal projects, hackathons, and collaborative development, I've continued to develop my technical abilities, teamwork, and approach to solving engineering problems.</p>
            <p>I'm currently seeking opportunities to gain hands-on industry experience, contribute to meaningful projects, collaborate with experienced developers, and grow as a software professional.</p>
            <p>Beyond writing code, I believe in continuous learning, innovation, and using technology to create meaningful impact.</p>
            <div className="facts">
              <div><small>Based in</small><b>Lagos, Nigeria</b></div>
              <div><small>Studying</small><b>B.Sc. Computer Science, UNILAG</b></div>
              <div><small>Focus</small><b>Backend engineering</b></div>
              <div><small>Languages</small><b>Python, JavaScript, TypeScript</b></div>
            </div>
          </div>
        </div>
      </section>

      <section className="band work" id="work">
        <div className="wrap">
          <h2>Projects</h2>
          <p className="sub">Things I've designed, built and shipped.</p>
          <div className="projects">
            {projects.map(p => (
              <article className="proj" key={p.name}>
                <div className="body">
                  <div className="meta"><span className={`st${p.wip ? ' w' : ''}`}>{p.status}</span><span>{p.when}</span></div>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul>
                  <div className="tags">{p.tags.map(t => <Tag key={t} name={t} />)}</div>
                  {p.links.length > 0 && (
                    <div className="links">{p.links.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener">{label}</a>)}</div>
                  )}
                </div>
                <Svg className="prev" html={previews[p.preview]} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="journey">
        <div className="wrap">
          <h2>Journey</h2>
          <div className="jgrid">
            <div><h3>Milestones</h3><ul className="tl">{milestones.map(Row)}</ul></div>
            <div><h3>Learning right now</h3><ul className="tl">{learning.map(Row)}</ul></div>
          </div>
        </div>
      </section>

      <section className="band connect" id="connect">
        <div className="wrap">
          <h2>Let's connect.</h2>
          <p className="sub">I'm open to internships, collaborations and projects where I can learn from experienced developers. Send me a message on any of these.</p>
          <div className="socials">
            {socials.map(s => (
              <a className="soc" key={s.id} href={s.url} target="_blank" rel="noopener">
                <Svg html={icons[s.id]} />
                <div><b>{s.name}</b><span>{s.handle}<em aria-hidden="true">↗</em></span></div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <footer>© 2026 Jeremiah Albert · Lagos, Nigeria</footer>

      <nav className="dock" aria-label="Quick navigation and social links">
        {[['home', 'Home', '#home'], ['user', 'About', '#about'], ['work', 'Projects', '#work'], ['path', 'Journey', '#journey']].map(([i, t, h]) => (
          <a key={h} href={h} aria-label={t}><Svg html={icons[i]} /></a>
        ))}
        <hr />
        {socials.map(s => <a key={s.id} href={s.url} target="_blank" rel="noopener" aria-label={s.name}><Svg html={icons[s.id]} /></a>)}
      </nav>
    </>
  )
}
