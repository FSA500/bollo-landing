import './App.css'

function Stars({ n = 5 }) {
  return <span className="stars">{'★'.repeat(n)}</span>
}

const STEPS = [
  { n: '1', title: 'Vi samler nye anmeldelser', body: 'Vi kontakter dine tilfredse kunder og guider dem til at skrive en anmeldelse på den rigtige platform.' },
  { n: '2', title: 'Vi svarer for dig',          body: 'Alle anmeldelser — positive, neutrale og negative — besvares professionelt i dit brands tone of voice.' },
  { n: '3', title: 'Du klatrer i rankingen',     body: 'Aktive profiler med høje ratings sender dig til toppen af Google Maps og AI-søgninger inden for 6 måneder.' },
]

const INDUSTRIES = [
  'Restauranter', 'Hoteller', 'Klinikker', 'Webshops',
  'Tandlæger', 'Fitnesscenter', 'Ejendomsmæglere', 'Caféer',
  'Autoværksteder', 'Advokatfirmaer', 'Frisører', 'Rengøring',
]

const PAIN_POINTS = [
  'Du har ikke tid til at svare på anmeldelser',
  'Negative anmeldelser sidder ubesvaret i dagevis',
  'Dine konkurrenter ligger over dig på Google Maps',
  'Du ved ikke, hvad dine kunder egentlig synes',
  'Du mister kunder, fordi din profil ser forældet ud',
]

export default function App() {
  return (
    <>
      {/* ── Navbar ── */}
      <nav className="nb">
        <div className="nb-inner">
          <a href="#" className="nb-logo">Bollo<sup>®</sup></a>
          <a href="#kontakt" className="nb-cta">Book gratis demo</a>
        </div>
      </nav>

      {/* ══ HERO ══ */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-eyebrow">
            <span className="live-dot" />
            Reputation Management
          </div>

          <h1 className="hero-h1">
            Få 5 stjerner.<br />
            Bliv fundet.<br />
            Få flere kunder.
          </h1>

          <p className="hero-sub">
            Bollo svarer på dine anmeldelser, samler nye og sørger for, at din virksomhed ligger øverst i søgningerne — helt uden du løfter en finger.
          </p>

          <div className="hero-actions">
            <a href="#kontakt" className="btn-dark">Book gratis demo</a>
            <a href="#kontakt" className="btn-ghost">
              <img className="btn-avatar" src="https://framerusercontent.com/images/hfneFL6CHBi5BnNvCeOaqU9HqE4.png" alt="" />
              <span className="btn-ghost-text">
                <span className="btn-ghost-main">Chat i 15 minutter</span>
                <span className="btn-ghost-sub"><span className="live-dot" />Vælg et tidspunkt</span>
              </span>
            </a>
          </div>

          <div className="hero-platforms">
            Virker på&ensp;
            <span className="plat-chip">Google Maps</span>
            <span className="plat-chip">Trustpilot</span>
            <span className="plat-chip">TripAdvisor</span>
          </div>
        </div>

        <div className="hero-right">
          {/* Review card 1 */}
          <div className="rv rv-main">
            <div className="rv-top">
              <span className="rv-dot" style={{ background: '#4285F4' }} />
              <span className="rv-plat">Google Maps</span>
              <span className="rv-time">2 min. siden</span>
            </div>
            <Stars />
            <p className="rv-text">"Fantastisk service og super mad — vi kommer helt sikkert tilbage!"</p>
            <p className="rv-author">Mette J.</p>
            <div className="rv-resp">
              <div className="rv-resp-label">Svar fra ejeren · Bollo</div>
              <p className="rv-resp-text">Tusind tak, Mette! Det varmer vores hjerter at læse 🌟 Vi glæder os til at se dig igen.</p>
            </div>
          </div>

          {/* Review card 2 */}
          <div className="rv rv-secondary">
            <div className="rv-top">
              <span className="rv-dot" style={{ background: '#00B67A' }} />
              <span className="rv-plat">Trustpilot</span>
              <span className="rv-time">14 min. siden</span>
            </div>
            <Stars />
            <p className="rv-text">"Hurtig levering og top kvalitet. Klart anbefalet!"</p>
            <p className="rv-author">Thomas K.</p>
          </div>

          {/* Floating badge */}
          <div className="rv-badge">
            <span className="rv-badge-num">+47%</span>
            <span className="rv-badge-sub">flere anmeldelser<br />på 30 dage</span>
          </div>
        </div>
      </section>

      {/* ══ STATS BAR ══ */}
      <div className="stats-bar">
        <div className="stats-inner">
          {[
            { n: '3×',    l: 'Flere anmeldelser på 90 dage' },
            { n: 'Top 5', l: 'Google Maps inden 6 måneder'  },
            { n: '24/7',  l: 'Professionelle svar altid'     },
          ].map((s, i) => (
            <div key={i} className="stat-item">
              <span className="stat-n">{s.n}</span>
              <span className="stat-l">{s.l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ══ PLATFORMS ══ */}
      <section className="sec" id="platforme">
        <div className="sec-inner">
          <div className="sec-head">
            <span className="eyebrow">Vi arbejder på</span>
            <h2 className="sec-h2">Dine kunder er her.<br />Nu er du det også.</h2>
            <p className="sec-p">Bollo styrer din tilstedeværelse på de tre platforme, der betyder mest for lokale virksomheder i Danmark.</p>
          </div>
          <div className="plat-grid">
            {[
              { name: 'Google Maps', score: '4.9', dot: '#4285F4', desc: 'Lokal søgning og kort. Dine kunder finder dig her først — og her dømmer de dig.' },
              { name: 'Trustpilot',  score: '4.8', dot: '#00B67A', desc: 'Verdens mest kendte anmeldelsesplatform. Høje ratings giver øjeblikkelig troværdighed.' },
              { name: 'TripAdvisor', score: '4.7', dot: '#34A853', desc: 'Afgørende for restauranter, hoteller og turistvirksomheder i hele verden.' },
            ].map((p, i) => (
              <div key={i} className="plat-card">
                <div className="plat-card-top">
                  <span className="plat-dot" style={{ background: p.dot }} />
                  <span className="plat-name">{p.name}</span>
                </div>
                <div className="plat-rating">
                  <Stars />
                  <span className="plat-score">{p.score}</span>
                </div>
                <p className="plat-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PAIN POINTS ══ */}
      <section className="sec sec-surface" id="problem">
        <div className="sec-inner">
          <div className="pain-layout">
            <div className="pain-left">
              <span className="eyebrow">Genkender du dette?</span>
              <h2 className="sec-h2 left">Du ved godt, at anmeldelser er vigtige.<br />Men du har aldrig tid.</h2>
            </div>
            <div className="pain-right">
              {PAIN_POINTS.map((p, i) => (
                <div key={i} className="pain-row">
                  <span className="pain-x">✕</span>
                  <span className="pain-txt">{p}</span>
                </div>
              ))}
              <div className="pain-sol">
                <span className="pain-sol-main">Bollo løser alt dette for dig —</span>
                <span className="pain-sol-sub">uden at du skal gøre noget som helst.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ HOW IT WORKS ══ */}
      <section className="sec" id="saadan">
        <div className="sec-inner">
          <div className="sec-head">
            <span className="eyebrow">Sådan virker det</span>
            <h2 className="sec-h2">3 trin. Ingen besvær.<br />Store resultater.</h2>
          </div>
          <div className="how-grid">
            {STEPS.map((s, i) => (
              <div key={i} className="how-card">
                <div className="how-num">{s.n}</div>
                <h3 className="how-title">{s.title}</h3>
                <p className="how-body">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ INDUSTRIES ══ */}
      <section className="sec sec-surface" id="brancher">
        <div className="sec-inner">
          <div className="sec-head">
            <span className="eyebrow">Brancher</span>
            <h2 className="sec-h2">Uanset hvad du driver,<br />hjælper vi dig.</h2>
            <p className="sec-p">Bollo er skabt til alle lokale virksomheder med kunder, der efterlader — eller burde efterlade — anmeldelser.</p>
          </div>
          <div className="ind-grid">
            {INDUSTRIES.map((ind, i) => (
              <div key={i} className="ind-pill">{ind}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ ABOUT ══ */}
      <section className="sec" id="om-bollo">
        <div className="sec-inner">
          <div className="about-layout">
            <div className="about-left">
              <span className="eyebrow">Om Bollo</span>
              <h2 className="sec-h2 left">Vi tager os af dit omdømme, så du kan tage dig af din forretning.</h2>
              <p className="sec-p left">Bollo er en dansk service, der specialiserer sig i online reputation management. Vi håndterer alt fra anmeldelsesindsamling til professionelle svar — tilpasset din branche og dine kunder.</p>
            </div>
            <div className="about-right">
              <div className="about-stats">
                {[
                  { n: 'Top 5', l: 'Google Maps inden 6 måneder' },
                  { n: '3×',    l: 'Flere anmeldelser'            },
                  { n: '24/7',  l: 'Vi er altid på'               },
                  { n: '100%',  l: 'Dansk support'                 },
                ].map((s, i) => (
                  <div key={i} className="about-stat">
                    <span className="about-stat-n">{s.n}</span>
                    <span className="about-stat-l">{s.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CONTACT ══ */}
      <section className="sec sec-dark" id="kontakt">
        <div className="sec-inner">
          <div className="cta-layout">
            <div className="cta-left">
              <span className="eyebrow light">Kom i gang</span>
              <h2 className="sec-h2 light">Klar til at få<br />5-stjernede anmeldelser?</h2>
              <p className="sec-p light">Book en gratis og uforpligtende demo. Vi viser dig præcist, hvad Bollo kan gøre for din virksomhed — ingen binding, ingen skjulte omkostninger.</p>
            </div>
            <div className="cta-right">
              <a href="mailto:hej@bollo.dk" className="btn-white">Book en gratis demo</a>
              <a href="tel:+4500000000" className="btn-ghost-dark">Ring til os</a>
              <div className="cta-chips">
                {['Svar inden 24 timer', 'Ingen bindingsperiode', 'Dansk support'].map((t, i) => (
                  <span key={i} className="cta-chip">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="ft">
        <div className="ft-inner">
          <a href="#" className="nb-logo">Bollo<sup>®</sup></a>
          <span className="ft-copy">© 2026 Bollo · hej@bollo.dk</span>
        </div>
      </footer>
    </>
  )
}
