import { useState } from 'react'
import './App.css'

/* ── Data ─────────────────────────────────────────── */
const NAV_LINKS = [
  { label: 'Løsningen',           href: '#losningen'  },
  { label: 'Hvorfor anmeldelser?', href: '#hvorfor'   },
  { label: 'Sådan virker det',    href: '#saadan'     },
  { label: 'Pris',                href: '#pris'       },
  { label: 'FAQ',                 href: '#faq'        },
  { label: 'Kontakt',             href: '#kontakt'    },
]

const PAIN_POINTS = [
  'Kunder efterlader sjældent anmeldelser af sig selv — selv når de er tilfredse',
  'Kritiske anmeldelser bliver ikke besvaret, og det skader tilliden til din virksomhed',
  'Utilfredse kunder opdages for sent — efter de har skrevet negativt online',
  'Konkurrenter opbygger et stærkere omdømme og tiltrækker dine potentielle kunder',
  'Personalet har ikke tid eller viden til at håndtere anmeldelser professionelt',
]

const STEPS = [
  {
    n: '01',
    title: 'Flere ægte anmeldelser',
    body: 'Vi hjælper dig med systematisk at indsamle ægte anmeldelser fra dine tilfredse kunder på Google Maps og Trustpilot — på en måde der føles naturlig og ubesværet for kunden.',
  },
  {
    n: '02',
    title: 'Personlig svarhåndtering',
    body: 'Alle anmeldelser — positive, neutrale og negative — besvares professionelt og i dit brands tone of voice. Aldrig generiske skabelonsvar.',
  },
  {
    n: '03',
    title: 'Tidlig opdagelse af utilfredse kunder',
    body: 'Vores feedbacksystem identificerer utilfredse kunder, inden de skriver negativt offentligt. Du kontaktes direkte, så du kan løse problemet i tide.',
  },
  {
    n: '04',
    title: 'QR-kode materialer',
    body: 'Vi leverer skræddersyede QR-kode materialer til dine fysiske lokationer, så det er nemt for kunder at efterlade en anmeldelse på stedet.',
  },
]

const HOW_PHASES = [
  {
    phase: 'Fase 1',
    title: 'Vi lærer dit brand at kende',
    body: 'I onboarding-fasen kortlægger vi din virksomheds tone of voice, dine værdier og din kundetype — så alle svar lyder som dig, ikke som en robot.',
  },
  {
    phase: 'Fase 2',
    title: 'Strømlining af feedback',
    body: 'Vi opsætter dine anmeldelsesflows og QR-materialer, og begynder at indsamle feedback fra dine kunder på en struktureret og skalerbar måde.',
  },
  {
    phase: 'Fase 3',
    title: 'Løbende reputation management',
    body: 'Herefter kører det på autopilot. Vi overvåger, svarer, indsamler og rapporterer løbende — mens du fokuserer på din forretning.',
  },
]

const PRICE_FEATURES = [
  'Google Maps & Trustpilot håndtering',
  'Personaliserede svar på alle anmeldelser',
  'Varsling ved utilfredse kunder',
  'QR-kode materialer til dine lokationer',
  'Månedlige rapporter og fremgangstal',
  'Ingen krav om ny software eller træning',
  'Dedikeret dansk support',
]

const FAQ_ITEMS = [
  {
    q: 'Kræver det ny software eller integration?',
    a: 'Nej. Bollo kræver ingen ny software, apps eller teknisk opsætning. Du giver os adgang til dine eksisterende profiler, og vi klarer resten. Din hverdag ændrer sig ikke.',
  },
  {
    q: 'Er anmeldelserne 100% ægte?',
    a: 'Ja, altid. Alle anmeldelser kommer fra dine rigtige kunder. Vi faciliterer processen og gør det nemt for dem at dele deres oplevelse — men vi fabricerer aldrig anmeldelser.',
  },
  {
    q: 'Hvilke platforme dækker I?',
    a: 'Vi dækker Google Maps og Trustpilot som standard. For virksomheder inden for hotel, restaurant og turisme kan TripAdvisor tilføjes.',
  },
  {
    q: 'Hvordan opdager I utilfredse kunder, inden de skriver negativt?',
    a: 'Vores feedbacksystem kontakter dine kunder, inden de når til de offentlige platforme. Registreres utilfredshed, kontakter vi dig direkte, så du kan handle hurtigt.',
  },
  {
    q: 'Lyder svarene som os — eller som standard-skabeloner?',
    a: 'De lyder som jer. I onboarding-fasen lærer vi jeres brand, tone og sprog at kende. Hvert svar er skræddersyet — og vores kunder bekræfter, at de ikke kan skelne det fra et svar de selv ville have skrevet.',
  },
  {
    q: 'Hvad koster det ved flere lokationer?',
    a: 'Grundprisen er 2.995 kr./md. per lokation ekskl. moms. Vi tilbyder attraktive mængderabatter fra 2 lokationer og opefter. Kontakt os for et tilpasset tilbud.',
  },
]

/* ── FAQ accordion ─────────────────────────────────── */
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq-item${open ? ' faq-open' : ''}`}>
      <button className="faq-q" onClick={() => setOpen(o => !o)}>
        <span>{q}</span>
        <span className="faq-icon">{open ? '−' : '+'}</span>
      </button>
      {open && <div className="faq-a">{a}</div>}
    </div>
  )
}

/* ── App ──────────────────────────────────────────── */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* ══ NAVBAR ══ */}
      <nav className="nb">
        <div className="nb-inner">
          <a href="#" className="nb-logo">Bollo</a>

          <div className={`nb-links${menuOpen ? ' nb-links-open' : ''}`}>
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} className="nb-link" onClick={() => setMenuOpen(false)}>
                {l.label}
              </a>
            ))}
          </div>

          <div className="nb-right">
            <a href="#kontakt" className="nb-cta">Gratis gennemgang</a>
            <button className="nb-hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      {/* ══ HERO ══ */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-tag">Reputation Management · Danmark</div>
          <h1 className="hero-h1">
            Flere anmeldelser.<br />
            Stærkere omdømme.<br />
            Flere kunder.
          </h1>
          <p className="hero-sub">
            Bollo hjælper din virksomhed med at få ægte anmeldelser på Google Maps og Trustpilot
            — og svarer professionelt på alle anmeldelser i dit brands navn.
          </p>
          <div className="hero-ctas">
            <a href="#kontakt" className="btn-primary">Få en gratis gennemgang</a>
            <a href="#kontakt" className="btn-outline">Tal med os i 15 minutter</a>
          </div>
          <div className="hero-trust">
            <span className="trust-item">✓&ensp;Ingen ny software</span>
            <span className="trust-sep">·</span>
            <span className="trust-item">✓&ensp;Dansk virksomhed</span>
            <span className="trust-sep">·</span>
            <span className="trust-item">✓&ensp;Rabat ved flere lokationer</span>
          </div>

          {/* Hero visual — review mockup */}
          <div className="hero-visual">
            <div className="rv-mock">
              <div className="rv-mock-header">
                <div className="rv-mock-dot" style={{ background: '#4285F4' }} />
                <span className="rv-mock-plat">Google Maps</span>
                <span className="rv-mock-score">4.9 ★★★★★</span>
              </div>
              <div className="rv-mock-review">
                <div className="rv-mock-stars">★★★★★</div>
                <p className="rv-mock-text">"Fantastisk oplevelse — de svarede straks på min anmeldelse, meget professionelt!"</p>
                <span className="rv-mock-name">Mette J. · 3 min. siden</span>
              </div>
              <div className="rv-mock-resp">
                <span className="rv-mock-resp-label">Svar fra ejeren</span>
                <p className="rv-mock-resp-text">Tusind tak, Mette! Det varmer os virkelig at høre — vi glæder os til at se dig igen snart 🙏</p>
              </div>
            </div>
            <div className="rv-mock rv-mock-tp">
              <div className="rv-mock-header">
                <div className="rv-mock-dot" style={{ background: '#00B67A' }} />
                <span className="rv-mock-plat">Trustpilot</span>
                <span className="rv-mock-score">4.8 ★★★★★</span>
              </div>
              <div className="rv-mock-review">
                <div className="rv-mock-stars">★★★★★</div>
                <p className="rv-mock-text">"Super god service og hurtig opfølgning. Klart anbefalet!"</p>
                <span className="rv-mock-name">Thomas K. · 1 time siden</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ PAIN POINTS ══ */}
      <section className="sec sec-light" id="losningen">
        <div className="sec-inner">
          <div className="sec-head">
            <span className="eyebrow">Kender du problemerne?</span>
            <h2 className="sec-h2">De fleste virksomheder taber kunder<br />på dårlig anmeldelseshåndtering</h2>
          </div>
          <div className="pain-list">
            {PAIN_POINTS.map((p, i) => (
              <div key={i} className="pain-row">
                <span className="pain-x">✕</span>
                <span className="pain-txt">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SOLUTION STEPS ══ */}
      <section className="sec" id="losningen-steps">
        <div className="sec-inner">
          <div className="sec-head">
            <span className="eyebrow">Løsningen</span>
            <h2 className="sec-h2">Alt hvad du har brug for —<br />ét samlet sted</h2>
            <p className="sec-p">Bollo overtager hele anmeldelsesprocessen fra start til slut. Du fokuserer på din forretning, vi klarer resten.</p>
          </div>
          <div className="steps-grid">
            {STEPS.map((s, i) => (
              <div key={i} className="step-card">
                <span className="step-n">{s.n}</span>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-body">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ COMPARISON ══ */}
      <section className="sec sec-light" id="hvorfor">
        <div className="sec-inner">
          <div className="sec-head">
            <span className="eyebrow">Hvorfor anmeldelser?</span>
            <h2 className="sec-h2">Kunder — og AI — vælger<br />den med flest gode anmeldelser</h2>
            <p className="sec-p">Når potentielle kunder søger efter en restaurant, klinik eller butik, er det anmeldelser og rating der afgør valget — ikke din hjemmeside.</p>
          </div>
          <div className="comp-layout">
            <div className="comp-card comp-bad">
              <div className="comp-label comp-label-bad">Din konkurrent</div>
              <div className="comp-stars">★★★★★</div>
              <div className="comp-count">4.9 · 312 anmeldelser</div>
              <p className="comp-reason">Vises øverst på Google Maps. Anbefales af AI. Tiltrækker nye kunder automatisk.</p>
            </div>
            <div className="comp-vs">VS</div>
            <div className="comp-card comp-good">
              <div className="comp-label comp-label-good">Din virksomhed i dag</div>
              <div className="comp-stars comp-stars-low">★★★☆☆</div>
              <div className="comp-count">3.4 · 18 anmeldelser</div>
              <p className="comp-reason">Vises ikke på første side. Overset af AI. Potentielle kunder vælger konkurrenten.</p>
            </div>
          </div>
          <div className="comp-cta">
            <p className="comp-cta-text">Med Bollo vender det billede — inden for 6 måneder.</p>
            <a href="#kontakt" className="btn-primary">Kom i gang i dag</a>
          </div>
        </div>
      </section>

      {/* ══ HOW IT WORKS ══ */}
      <section className="sec" id="saadan">
        <div className="sec-inner">
          <div className="sec-head">
            <span className="eyebrow">Sådan virker det</span>
            <h2 className="sec-h2">Fra opstart til resultater<br />på under 30 dage</h2>
          </div>
          <div className="phases-list">
            {HOW_PHASES.map((p, i) => (
              <div key={i} className="phase-row">
                <div className="phase-left">
                  <span className="phase-label">{p.phase}</span>
                  <h3 className="phase-title">{p.title}</h3>
                </div>
                <p className="phase-body">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PRICING ══ */}
      <section className="sec sec-light" id="pris">
        <div className="sec-inner">
          <div className="sec-head">
            <span className="eyebrow">Pris</span>
            <h2 className="sec-h2">Én fast månedlig pris.<br />Ingen skjulte omkostninger.</h2>
          </div>
          <div className="price-layout">
            <div className="price-card">
              <div className="price-top">
                <span className="price-plan">Standard</span>
                <div className="price-amount">
                  <span className="price-num">2.995</span>
                  <span className="price-unit">kr./md.<br /><small>per lokation, ekskl. moms</small></span>
                </div>
              </div>
              <ul className="price-features">
                {PRICE_FEATURES.map((f, i) => (
                  <li key={i} className="price-feat">
                    <span className="price-check">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#kontakt" className="btn-primary btn-full">Book gratis gennemgang</a>
              <p className="price-note">Ingen binding · Opsig med 1 måneds varsel</p>
            </div>
            <div className="price-info">
              <h3 className="price-info-title">Har du flere lokationer?</h3>
              <p className="price-info-body">Vi tilbyder attraktive mængderabatter fra 2 lokationer og opefter. Kontakt os for et tilpasset tilbud til din kæde eller franchise.</p>
              <a href="#kontakt" className="btn-outline price-info-btn">Få et tilpasset tilbud</a>
              <div className="price-platforms">
                <div className="pp-item">
                  <span className="pp-dot" style={{ background: '#4285F4' }} />
                  Google Maps
                </div>
                <div className="pp-item">
                  <span className="pp-dot" style={{ background: '#00B67A' }} />
                  Trustpilot
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FAQ ══ */}
      <section className="sec" id="faq">
        <div className="sec-inner">
          <div className="sec-head">
            <span className="eyebrow">FAQ</span>
            <h2 className="sec-h2">Ofte stillede spørgsmål</h2>
          </div>
          <div className="faq-list">
            {FAQ_ITEMS.map((item, i) => (
              <FaqItem key={i} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ CONTACT ══ */}
      <section className="sec sec-dark" id="kontakt">
        <div className="sec-inner">
          <div className="contact-layout">
            <div className="contact-left">
              <span className="eyebrow light">Kontakt</span>
              <h2 className="sec-h2 light">Få en gratis<br />gennemgang af<br />dit omdømme</h2>
              <p className="sec-p light">Vi gennemgår din nuværende tilstedeværelse på Google Maps og Trustpilot, og fortæller dig præcis hvad der skal til for at forbedre din rating og synlighed.</p>
              <div className="contact-trust">
                <div className="ct-item"><span className="ct-check">✓</span> Svar inden 24 timer</div>
                <div className="ct-item"><span className="ct-check">✓</span> Ingen forpligtelse</div>
                <div className="ct-item"><span className="ct-check">✓</span> Dansk support</div>
              </div>
            </div>
            <form className="contact-form" onSubmit={e => e.preventDefault()}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Navn</label>
                  <input className="form-input" type="text" placeholder="Dit fulde navn" />
                </div>
                <div className="form-group">
                  <label className="form-label">Virksomhed</label>
                  <input className="form-input" type="text" placeholder="Virksomhedens navn" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input className="form-input" type="email" placeholder="din@email.dk" />
                </div>
                <div className="form-group">
                  <label className="form-label">Telefon</label>
                  <input className="form-input" type="tel" placeholder="+45 00 00 00 00" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Foretrukne kontaktdage</label>
                <div className="form-days">
                  {['Man', 'Tir', 'Ons', 'Tor', 'Fre'].map(d => (
                    <label key={d} className="form-day">
                      <input type="checkbox" />
                      <span>{d}</span>
                    </label>
                  ))}
                </div>
              </div>
              <button type="submit" className="btn-primary btn-full">Send besked</button>
            </form>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="ft">
        <div className="ft-inner">
          <div className="ft-left">
            <a href="#" className="nb-logo ft-logo">Bollo</a>
            <p className="ft-cvr">CVR DK38531034</p>
            <a href="mailto:hej@bollo.dk" className="ft-email">hej@bollo.dk</a>
          </div>
          <div className="ft-links">
            <a href="#" className="ft-link">Privatlivspolitik</a>
            <a href="#" className="ft-link">Cookiepolitik</a>
            <a href="#" className="ft-link">Handelsbetingelser</a>
          </div>
          <p className="ft-copy">© 2026 Bollo. Alle rettigheder forbeholdes.</p>
        </div>
      </footer>
    </>
  )
}
