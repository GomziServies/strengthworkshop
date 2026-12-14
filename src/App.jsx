import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE, WORKSHOP, FOUNDER, TESTIMONIALS, COMPETITION_PHOTOS, PROBLEMS, LIFTS, LADDER, OUTCOMES, AUDIENCE, SCHEDULE, INCLUDES, COMBOS, FAQS } from './data.js';
import { useReveal, useOffer, seatLine, formatINR, formatDate, waLink, pad, Faq, Logo, Icon, MobileBar, TopBar, bookable } from './shared.jsx';
import RegisterModal from './RegisterModal.jsx';
import SiteFooter from './SiteFooter.jsx';
import CertificateCarousel from './CertificateCarousel.jsx';
import CompetitionGallery from './CompetitionGallery.jsx';

/* STRENGTH — "gym poster / scoreboard" layout: heavy uppercase type, a lime poster hero,
   a moving ticker of the lifts, big numbers everywhere, a staircase for the load ladder,
   a workout-log schedule and a scoreboard for the fee. */

/** Fit supplied cutouts to their visible area without changing the source images. */
function LiftPhoto({ lift }) {
  if (!lift.imageCutout) {
    return <img className="lab-photo" src={lift.image} alt={lift.imageAlt} width={lift.imageWidth || 960} height={lift.imageHeight || 640} loading="lazy" decoding="async" style={{ objectPosition: lift.imagePosition || '50% 50%' }} />;
  }

  const width = lift.imageWidth;
  const height = lift.imageHeight;
  const top = Math.round(width * Math.abs(parseFloat(lift.imageMarginTop || '-19%')) / 100);
  const bottom = Math.round(width * Math.abs(parseFloat(lift.imageMarginBottom || '-5%')) / 100);

  return (
    <svg className="lab-photo lab-photo-cutout" viewBox={`0 ${top} ${width} ${height - top - bottom}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label={lift.imageAlt}>
      <image href={lift.image} width={width} height={height} />
    </svg>
  );
}

/** Lift menu on the left (big names), coaching panel on the right. */
function LiftLab() {
  const [sel, setSel] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1020px)').matches : false,
  );
  const menuRef = useRef(null);
  const tabRefs = useRef([]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1020px)');
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Auto-advance every 3s on mobile and smoothly center the active tab horizontally.
  useEffect(() => {
    if (!isMobile || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setTimeout(() => setSel((i) => (i + 1) % LIFTS.length), 3000);
    return () => clearTimeout(id);
  }, [sel, isMobile]);

  useEffect(() => {
    if (!isMobile) return;
    const menu = menuRef.current;
    const btn = tabRefs.current[sel];
    if (!menu || !btn) return;
    const left = btn.offsetLeft - (menu.clientWidth - btn.clientWidth) / 2;
    menu.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }, [sel, isMobile]);

  const l = LIFTS[sel];
  return (
    <div className="lab">
      <div className="lab-menu" role="tablist" aria-label="Lifts" ref={menuRef}>
        {LIFTS.map((x, i) => (
          <button
            key={x.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            aria-selected={i === sel}
            className={i === sel ? 'on' : ''}
            onClick={() => setSel(i)}
            onMouseEnter={() => setSel(i)}
          >
            <span className="lm-no">{pad(i + 1)}</span>
            <span className="lm-name">{x.name}</span>
            <span className="lm-type">{x.type}</span>
          </button>
        ))}
      </div>
      <div className="lab-panel" role="tabpanel" key={l.id} data-spot>
        <div className="lab-visual lab-visual-photo">
          <div className="lab-photo-labels">
            <span className="lab-type">{l.type}</span>
            <span className="lab-name">{l.name}</span>
          </div>
          <div className="lab-photo-frame">
            <LiftPhoto lift={l} />
          </div>
        </div>
        <div className="lab-copy">
          <h3>3 cues we drill</h3>
          <ol>
            {l.cues.map((c, i) => (
              <li key={c} style={{ animationDelay: `${i * 90}ms` }}>
                <b>{i + 1}</b>
                {c}
              </li>
            ))}
          </ol>
          <p className="fault">
            <span>Fault we fix</span>
            {l.fault}
          </p>
          {l.imageSource && l.imageAuthor && <p className="lab-photo-credit">
            Photo: <a href={l.imageSource} target="_blank" rel="noreferrer">{l.imageAuthor}</a>
            {' · '}<a href={l.imageLicenseUrl || l.imageSource} target="_blank" rel="noreferrer">{l.imageLicense}</a>
            <span>Resized for display.</span>
          </p>}
        </div>
      </div>
    </div>
  );
}

/** Side view of the load at each ladder step: PVC pipe → empty bar → bar with plates. */
function LoadArt({ level }) {
  const ink = '#3b4428';
  const steel = '#9aa190';
  return (
    <svg viewBox="0 0 320 130" className={'load load-' + level}>
      <line x1="8" y1="112" x2="312" y2="112" className="load-floor" />
      {level === 0 && (
        <g className="load-bar">
          <rect x="34" y="66" width="252" height="9" rx="4.5" fill="#fff" stroke={ink} strokeWidth="2" />
          <rect x="34" y="66" width="10" height="9" rx="3" fill="#ffb347" />
          <rect x="276" y="66" width="10" height="9" rx="3" fill="#ffb347" />
        </g>
      )}
      {level > 0 && (
        <g className="load-bar">
          <rect x="70" y="67" width="180" height="7" rx="3.5" fill={steel} />
          <rect x="18" y="64" width="50" height="13" rx="4" fill="#c6cbbd" stroke={ink} strokeWidth="1.5" />
          <rect x="252" y="64" width="50" height="13" rx="4" fill="#c6cbbd" stroke={ink} strokeWidth="1.5" />
          <rect x="64" y="58" width="8" height="25" rx="2" fill="#4c6a07" />
          <rect x="248" y="58" width="8" height="25" rx="2" fill="#4c6a07" />
        </g>
      )}
      {level === 2 && (
        <g className="load-plates">
          <g className="pl-l">
            <rect x="46" y="31" width="16" height="81" rx="4" fill="#99c229" stroke={ink} strokeWidth="1.5" />
            <rect x="30" y="31" width="16" height="81" rx="4" fill="#b7d65a" stroke={ink} strokeWidth="1.5" />
            <rect x="20" y="49" width="10" height="45" rx="3" fill="#4c6a07" />
          </g>
          <g className="pl-r">
            <rect x="258" y="31" width="16" height="81" rx="4" fill="#99c229" stroke={ink} strokeWidth="1.5" />
            <rect x="274" y="31" width="16" height="81" rx="4" fill="#b7d65a" stroke={ink} strokeWidth="1.5" />
            <rect x="290" y="49" width="10" height="45" rx="3" fill="#4c6a07" />
          </g>
        </g>
      )}
    </svg>
  );
}

function SeatMeter({ offer }) {
  return (
    <div className="seat-meter" aria-label={seatLine(offer)}>
      <div className="seat-dots">
        {Array.from({ length: WORKSHOP.seatsTotal }).map((_, i) => (
          <span key={i} className={i < offer.seatsTaken ? 'taken' : ''} />
        ))}
      </div>
      <small>{seatLine(offer)}</small>
    </div>
  );
}

const TICKER = ['Squat', 'Bench press', 'Deadlift', 'Snatch', 'Clean & jerk', 'Bracing', 'Programming', 'Spotting'];

/** Premium layer: cards marked [data-spot] get a soft lime spotlight that follows the pointer (see luxe.css). */
function useSpotlight() {
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest && e.target.closest('[data-spot]');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
}

/** Counts a number up from 0 the first time it scrolls into view. */
function CountUp({ to, ms = 1200 }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / ms);
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, ms]);
  return <span ref={ref}>{n}</span>;
}

export default function App() {
  useReveal();
  useSpotlight();
  const offer = useOffer();
  const [open, setOpen] = useState(false);
  const [pkg, setPkg] = useState('single');
  // register() from a button opens the workshop; register('all-4' | 'cupping-peptide' | 'group') preselects a package.
  const register = useCallback((p) => {
    setPkg(typeof p === 'string' ? p : 'single');
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const cta = offer.noBatches ? 'New dates coming soon' : offer.soldOut ? 'Join the waitlist' : 'Reserve my spot';

  const board = [
    [WORKSHOP.hours, 'Hours', 'on the platform'],
    [LIFTS.length, 'Lifts', 'coached rep by rep'],
    [WORKSHOP.seatsTotal, 'Lifters', 'max per batch'],
    [formatDate(offer.batch.date, { day: 'numeric', month: 'short' }), 'Date', WORKSHOP.timeLabel],
  ];

  return (
    <>
      <TopBar offer={offer} onReserve={register} />
      <header className="nav">
        <div className="wrap nav-in">
          <a href="#top" className="brand" aria-label="FGIIT Fitness Academy home">
            <Logo size={38} />
            <span>
              <b>FGIIT</b>
              <small>Strength Masterclass</small>
            </span>
          </a>
          <nav className="nav-links" aria-label="Sections">
            <a href="#lifts">The lifts</a>
            <a href="#learn">Outcomes</a>
            <a href="#day">Schedule</a>
            {COMPETITION_PHOTOS.length > 0 && <a href="#competition">Competition</a>}
            <a href="#certificate">Certificate</a>
            <a href="#price">Fee</a>
            <a href="#faq">FAQ</a>
          </nav>
          <button className="btn btn-sm" onClick={register}>
            Reserve · {formatINR(offer.price)}{' '}
            {offer.early && <s className="nav-cut">{formatINR(offer.full)}</s>}
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO: lime poster */}
        <section className="hero">
          <div className="wrap">
            <div className="poster">
              <div className="poster-aura" aria-hidden="true">
                <span className="aura a1" />
                <span className="aura a2" />
                <span className="aura-grid" />
              </div>
              <div className="poster-top" data-reveal>
                <span className="tag">
                  <i aria-hidden="true" /> Weightlifting &amp; Powerlifting Masterclass
                </span>
                <span className="tag tag-plain">{formatDate(offer.batch.date)} · Adajan, Surat</span>
              </div>
              <h1 data-reveal style={{ '--d': 1 }}>
                <span>Don&apos;t just lift.</span>
                <span className="l2">Master the art of lifting.</span>
              </h1>
              <div className="poster-bottom">
                <div className="poster-copy" data-reveal style={{ '--d': 2 }}>
                  <p className="lead">
                    Master weightlifting, powerlifting &amp; strength training. Squat, bench, deadlift, snatch and clean &amp; jerk, coached rep by rep in one full day. Lift better yourself, and learn to teach it to every client.
                  </p>
                  <div className="cta-row">
                    <button className="btn btn-dark" onClick={register}>
                      {cta} · {formatINR(offer.price)} <Icon name="arrow" />
                    </button>
                    <a className="btn btn-whatsapp" href={waLink()} target="_blank" rel="noreferrer">
                      <Icon name="whatsapp" size={24} /> WhatsApp us
                    </a>
                  </div>
                  {offer.early && (
                    <p className="hero-eb">
                      <Icon name="spark" size={16} /> Early bird {formatINR(offer.price)} · save {formatINR(offer.save)} until{' '}
                      {offer.ebEnd.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </p>
                  )}
                </div>
                <img className="lifter" src="./lifter.webp" alt="Powerlifter pulling a heavy deadlift with red bumper plates" width="1200" height="1006" fetchPriority="high" />
              </div>
            </div>

            <dl className="board" data-reveal style={{ '--d': 2 }}>
              {board.map(([v, k, s]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>
                    <b>{typeof v === 'number' ? <CountUp to={v} /> : v}</b>
                    <small>{s}</small>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* TICKER */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((n) => (
              <span key={n}>
                {TICKER.map((t) => (
                  <em key={t}>
                    {t} <i>✕</i>
                  </em>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* PROBLEM: big numbered rows */}
        <section className="section wrap problem">
          <div className="sec-head problem-heading" data-reveal>
            <span className="kicker">Why this day</span>
            <h2>
              Most gym-goers lift for years <span className="hl">without anyone</span> fixing their technique.
            </h2>
          </div>
          <ol className="reps">
            {PROBLEMS.map((p, i) => (
              <li key={i} data-reveal style={{ '--d': i }}>
                <span className="rep-no">{pad(i + 1)}</span>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* LIFTS */}
        <section className="section lift-sec" id="lifts">
          <div className="wrap">
            <div className="sec-head lifts-heading" data-reveal>
              <span className="kicker">Five lifts · one day</span>
              <h2>Pick a lift. See what we coach.</h2>
            </div>
            <div data-reveal>
              <LiftLab />
            </div>
          </div>
        </section>

        {/* LADDER: staircase */}
        <section className="section wrap">
          <div className="sec-head progression-heading" data-reveal>
            <span className="kicker">How the Olympic lifts are taught</span>
            <h2>Earn every kilo.</h2>
          </div>
          <ol className="stairs">
            {LADDER.map((s, i) => (
              <li className={'stair s' + i} key={s.step} data-reveal style={{ '--d': i }}>
                <div className="stair-art" aria-hidden="true">
                  <LoadArt level={i} />
                </div>
                <div className="stair-block" data-spot>
                  <span className="stair-no">{i + 1}</span>
                  <span className="stair-kg">{s.kg}</span>
                  <h3>{s.step}</h3>
                  <p>{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="ladder-rule" data-reveal>
            <Icon name="check" size={18} /> Move up a step only when the movement holds.
          </p>
        </section>

        {/* OUTCOMES */}
        <section className="section outcomes-sec" id="learn">
          <div className="wrap">
            <div className="sec-head outcomes-heading" data-reveal>
              <span className="kicker">What you walk out with</span>
              <h2>By 5:30 PM, you'll be able to</h2>
            </div>
            <div className="outcomes">
              {OUTCOMES.map((o, i) => (
                <article className="o-tile" key={o.t} data-reveal data-spot style={{ '--d': i % 3 }}>
                  <span className="o-no">{pad(i + 1)}</span>
                  <h3>{o.t}</h3>
                  <p>{o.d}</p>
                </article>
              ))}
            </div>
            <div className="audience" data-reveal>
              <span className="aud-k">Built for</span>
              {AUDIENCE.map((a) => (
                <span className="aud-chip" key={a}>
                  {a}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SCHEDULE: workout log */}
        <section className="section wrap" id="day">
          <div className="sec-head schedule-heading" data-reveal>
            <span className="kicker">The day</span>
            <h2>
              Theory in the morning. <span className="soft">Hands-on all afternoon.</span>
            </h2>
            <p>Small batch of {WORKSHOP.seatsTotal}, so every lifter gets coached, not just watched.</p>
          </div>
          <div className="log" role="table" aria-label="Schedule" data-reveal>
            <div className="log-row log-head" role="row">
              <span role="columnheader">Time</span>
              <span role="columnheader">Session</span>
              <span role="columnheader">Block</span>
            </div>
            {SCHEDULE.map((s, i) => (
              <div className={'log-row b-' + s.block.toLowerCase()} role="row" key={i}>
                <span className="log-time" role="cell">
                  {s.time}
                  <small>{s.ap}</small>
                </span>
                <span className="log-title" role="cell">
                  {s.title}
                </span>
                <span className="log-block" role="cell">
                  <i>{s.block}</i>
                </span>
              </div>
            ))}
          </div>
        </section>

        {COMPETITION_PHOTOS.length > 0 && (
          <section className="section wrap competition-section" id="competition" aria-labelledby="competition-title">
            <div className="sec-head" data-reveal>
              <span className="kicker">On the platform</span>
              <h2 id="competition-title">Powerlifting <span className="soft">competition.</span></h2>
              <p>From the lifting platform to the awards. A glimpse of the athletes and the community.</p>
            </div>
            <CompetitionGallery photos={COMPETITION_PHOTOS} />
          </section>
        )}

        {/* COACH */}
        <section className="section wrap">
          <div className="coach" data-reveal data-spot>
            <div className="coach-photo">{FOUNDER.photo ? <img src={FOUNDER.photo} alt={FOUNDER.photoAlt || FOUNDER.name} style={{ objectPosition: FOUNDER.photoPos }} loading="lazy" /> : <span aria-hidden="true">GJ</span>}</div>
            <div className="coach-copy">
              <span className="kicker">Learn from FGIIT</span>
              {FOUNDER.quote ? <blockquote>“{FOUNDER.quote}”</blockquote> : <h2>Coached the FGIIT way. Every rep watched.</h2>}
              <p className="coach-name">
                <b>{FOUNDER.name}</b>
                <span>{FOUNDER.role}</span>
              </p>
              {FOUNDER.leadTrainer && <p className="coach-lead">Lead coach: {FOUNDER.leadTrainer}</p>}
              {FOUNDER.stats.length > 0 && (
                <div className="coach-stats">
                  {FOUNDER.stats.map((s) => (
                    <div key={s.label}>
                      <b>{s.value}</b>
                      <small>{s.label}</small>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {TESTIMONIALS.length > 0 && (
          <section className="section wrap">
            <div className="quotes">
              {TESTIMONIALS.map((t, i) => (
                <figure className="quote" key={i} data-reveal style={{ '--d': i }}>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    {t.name} · {t.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* CERTIFICATE */}
        <section className="section wrap certificate-section" id="certificate" aria-labelledby="certificate-title">
          <div className="certificate-copy" data-reveal>
            <span className="kicker">FGIIT certification</span>
            <h2 id="certificate-title">A closer look at <span className="soft">our certificates.</span></h2>
            <p>A glimpse of FGIIT certificate presentations and graduates holding their Diploma in Personal Trainer certificates.</p>
            <p className="certificate-note">Your 1-day Weightlifting &amp; Powerlifting workshop includes an FGIIT Certificate of Participation.</p>
          </div>
          <CertificateCarousel photos={[
            { src: './certificate-graduate-1.png', alt: 'A woman holding her FGIIT Diploma in Personal Trainer certificate', caption: 'FGIIT Diploma in Personal Trainer', width: 1500, height: 1500 },
            { src: './certificate-graduate-2.png', alt: 'A man holding his FGIIT Diploma in Personal Trainer certificate', caption: 'FGIIT Diploma in Personal Trainer', width: 1500, height: 1500 },
          ]} />
        </section>

        {/* PRICE: scoreboard */}
        <section className="section wrap" id="price">
          <div className="sec-head pricing-heading" data-reveal>
            <span className="kicker">Reserve your spot</span>
            <h2>
              One day. One fee. <span className="soft">Everything included.</span>
            </h2>
          </div>
          <div className="scoreboard" data-reveal>
            <div className="sb-cell sb-price">
              <small>{WORKSHOP.short}</small>
              <b>{formatINR(offer.price)}</b>
              {offer.early && (
                <span>
                  <s>{formatINR(offer.full)}</s> save {formatINR(offer.save)}
                </span>
              )}
            </div>
            <div className="sb-cell sb-clock">
              {offer.early ? (
                <>
                  <small>Early bird ends in</small>
                  <div className="digits">
                    {[
                      ['d', 'Days'],
                      ['h', 'Hrs'],
                      ['m', 'Min'],
                      ['s', 'Sec'],
                    ].map(([k, l]) => (
                      <span key={k}>
                        <b>{pad(offer.cd[k])}</b>
                        <i>{l}</i>
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <small>Batch</small>
                  <p className="pc-note">{offer.noBatches ? 'New workshop dates will be announced soon.' : `${formatDate(offer.batch.date)} · Early bird has closed.`}</p>
                </>
              )}
            </div>
            <div className="sb-cell sb-cta">
              <SeatMeter offer={offer} />
              <button className="btn btn-block" onClick={register}>
                {cta} <Icon name="arrow" />
              </button>
              <p className="pc-fine">UPI, cards and net banking · Non-refundable</p>
            </div>
          </div>
          <div className="price-foot">
            <ul className="includes" data-reveal>
              {INCLUDES.map((x) => (
                <li key={x}>
                  <Icon name="check" size={16} /> {x}
                </li>
              ))}
            </ul>
            <div className="deals" data-reveal style={{ '--d': 1 }}>
              {COMBOS.map((c) => (
                <div className="deal" key={c.name} data-spot {...bookable(() => register(c.id))}>
                  <small>Combo</small>
                  <b>{c.name}</b>
                  <span>
                    {formatINR(c.price)} <s>{formatINR(c.was)}</s>
                  </span>
                </div>
              ))}
              <div className="deal" data-spot {...bookable(() => register('group'))}>
                <small>Group</small>
                <b>3 or more lifters</b>
                <span>10% off each</span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ: a centered introduction and a single column of divided rows. */}
        <section className="section faq-sec" id="faq">
          <div className="wrap faq-inner">
            <div className="sec-head faq-heading" data-reveal>
              <span className="kicker">Questions</span>
              <h2>Frequently asked</h2>
            </div>
            <div className="faqs" data-reveal>
              {FAQS.map((f) => (
                <Faq key={f.q} q={f.q} a={f.a} />
              ))}
            </div>
          </div>
        </section>

        {/* FINAL */}
        <section className="final-sec">
          <div className="wrap">
            <div className="final" data-reveal>
              <div className="poster-aura" aria-hidden="true">
                <span className="aura a1" />
                <span className="aura a2" />
                <span className="aura-grid" />
              </div>
              <h2>
                Stop guessing
                <br />
                under the bar.
              </h2>
              <div className="final-side">
                <p className="final-copy">
                  Learn the right weightlifting and powerlifting techniques, understand biomechanics, and master every rep.
                </p>
                <div className="cta-row">
                  <button className="btn btn-dark" onClick={register}>
                    {cta} · {formatINR(offer.price)} <Icon name="arrow" />
                  </button>
                  <a className="btn btn-whatsapp" href={waLink()} target="_blank" rel="noreferrer">
                    <Icon name="whatsapp" size={24} /> WhatsApp us
                  </a>
                </div>
                <p className="final-note">{seatLine(offer)}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <MobileBar offer={offer} onRegister={register} />
      <RegisterModal open={open} onClose={close} offer={offer} initialPackage={pkg} />
    </>
  );
}
