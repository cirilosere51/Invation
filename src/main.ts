import './style.css'

const targetDate = new Date('2027-01-11T10:00:00+08:00')

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('Application root not found')
}

app.innerHTML = `
  <div class="page-shell">
    <div class="petals" aria-hidden="true"></div>

    <header class="hero-card reveal">
      <div class="hero-topline">
        <span>Wedding Invitation</span>
        <span>Save the Date</span>
      </div>

      <p class="eyebrow">You are warmly invited to celebrate</p>
      <h1><span>Paul Gembert S. Walog</span><span class="amp">&</span><span>Princess A. Torreon</span></h1>
      <p class="tagline">Together with our families, we invite you to witness our vows and share our joy.</p>

      <div class="date-panel">
        <div class="date-part">
          <span class="label">Monday</span>
          <strong>11</strong>
          <span class="month">January 2027</span>
        </div>

        <div class="details-part">
          <span class="time">10:00 AM</span>
          <span class="venue">Buyog Ilaya, Getafe, Bohol</span>
        </div>
      </div>
    </header>

    <main class="content reveal">
      <section class="info-card">
        <p class="section-label">Our Story</p>
        <h2>Two hearts, one forever promise</h2>
        <p>
          Our love story began with a simple hello and a beautiful connection that grew into a deep bond.
          We are now ready to begin a new chapter filled with love, laughter, and a lifetime of togetherness.
          Your presence will make our celebration even more unforgettable.
        </p>
      </section>

      <section class="info-card gallery-card">
        <p class="section-label">Our Moments</p>
        <h2>Little adventures, together</h2>
        <div class="slideshow" data-slideshow aria-roledescription="carousel" aria-label="Photo slideshow">
          <div class="slide-stage">
            <figure class="slide active" aria-hidden="false">
              <div class="slide-backdrop" style="background-image: url('/photos/prenup-featured.jpg')"></div>
              <button type="button" class="slide-photo" data-photo="/photos/prenup-featured.jpg" aria-label="View photo full screen: Princess seated with Gembert standing behind her, both smiling, holding a white bouquet">
                <img src="/photos/prenup-featured.jpg" alt="Princess seated with Gembert standing behind her, both smiling, holding a white bouquet" width="1067" height="1600" decoding="async" />
              </button>
            </figure>
            <figure class="slide" aria-hidden="true">
              <div class="slide-backdrop" style="background-image: url('/photos/prenup-embrace.jpg')"></div>
              <button type="button" class="slide-photo" data-photo="/photos/prenup-embrace.jpg" aria-label="View photo full screen: Princess and Gembert embracing and smiling at each other" tabindex="-1">
                <img src="/photos/prenup-embrace.jpg" alt="Princess and Gembert embracing and smiling at each other" width="1067" height="1600" loading="lazy" decoding="async" />
              </button>
            </figure>
            <figure class="slide" aria-hidden="true">
              <div class="slide-backdrop" style="background-image: url('/photos/prenup-bouquet.jpg')"></div>
              <button type="button" class="slide-photo" data-photo="/photos/prenup-bouquet.jpg" aria-label="View photo full screen: Princess seated on Gembert's lap, holding a white bouquet above his head" tabindex="-1">
                <img src="/photos/prenup-bouquet.jpg" alt="Princess seated on Gembert's lap, holding a white bouquet above his head" width="1067" height="1600" loading="lazy" decoding="async" />
              </button>
            </figure>
            <figure class="slide" aria-hidden="true">
              <div class="slide-backdrop" style="background-image: url('/photos/prenup-bride.jpg')"></div>
              <button type="button" class="slide-photo" data-photo="/photos/prenup-bride.jpg" aria-label="View photo full screen: Princess in a white dress and floral crown, holding a white bouquet" tabindex="-1">
                <img src="/photos/prenup-bride.jpg" alt="Princess in a white dress and floral crown, holding a white bouquet" width="1067" height="1600" loading="lazy" decoding="async" />
              </button>
            </figure>
            <figure class="slide" aria-hidden="true">
              <div class="slide-backdrop" style="background-image: url('/photos/prenup-hug.jpg')"></div>
              <button type="button" class="slide-photo" data-photo="/photos/prenup-hug.jpg" aria-label="View photo full screen: Princess hugging Gembert from behind, both wearing playful sunglasses" tabindex="-1">
                <img src="/photos/prenup-hug.jpg" alt="Princess hugging Gembert from behind, both wearing playful sunglasses" width="1067" height="1600" loading="lazy" decoding="async" />
              </button>
            </figure>
            <figure class="slide" aria-hidden="true">
              <div class="slide-backdrop" style="background-image: url('/photos/prenup-smile.jpg')"></div>
              <button type="button" class="slide-photo" data-photo="/photos/prenup-smile.jpg" aria-label="View photo full screen: Gembert and Princess smiling together on a chair, bouquet raised" tabindex="-1">
                <img src="/photos/prenup-smile.jpg" alt="Gembert and Princess smiling together on a chair, bouquet raised" width="1067" height="1600" loading="lazy" decoding="async" />
              </button>
            </figure>
            <figure class="slide" aria-hidden="true">
              <div class="slide-backdrop" style="background-image: url('/photos/prenup-kiss.jpg')"></div>
              <button type="button" class="slide-photo" data-photo="/photos/prenup-kiss.jpg" aria-label="View photo full screen: Gembert and Princess sharing a kiss behind a white bouquet" tabindex="-1">
                <img src="/photos/prenup-kiss.jpg" alt="Gembert and Princess sharing a kiss behind a white bouquet" width="1067" height="1600" loading="lazy" decoding="async" />
              </button>
            </figure>
            <button type="button" class="slide-nav slide-prev" aria-label="Previous photo">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" class="slide-nav slide-next" aria-label="Next photo">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
            <div class="slide-counter" aria-live="polite"><strong data-slide-current>01</strong><span>/ 07</span></div>
            <div class="slide-progress" aria-hidden="true"><span></span></div>
          </div>
          <div class="slide-thumbs">
          <button type="button" class="slide-thumb active" data-slide="0" aria-label="Show photo 1 of 7" aria-current="true">
            <img src="/photos/prenup-featured.jpg" alt="" width="1067" height="1600" loading="lazy" decoding="async" />
          </button>
          <button type="button" class="slide-thumb" data-slide="1" aria-label="Show photo 2 of 7">
            <img src="/photos/prenup-embrace.jpg" alt="" width="1067" height="1600" loading="lazy" decoding="async" />
          </button>
          <button type="button" class="slide-thumb" data-slide="2" aria-label="Show photo 3 of 7">
            <img src="/photos/prenup-bouquet.jpg" alt="" width="1067" height="1600" loading="lazy" decoding="async" />
          </button>
          <button type="button" class="slide-thumb" data-slide="3" aria-label="Show photo 4 of 7">
            <img src="/photos/prenup-bride.jpg" alt="" width="1067" height="1600" loading="lazy" decoding="async" />
          </button>
          <button type="button" class="slide-thumb" data-slide="4" aria-label="Show photo 5 of 7">
            <img src="/photos/prenup-hug.jpg" alt="" width="1067" height="1600" loading="lazy" decoding="async" />
          </button>
          <button type="button" class="slide-thumb" data-slide="5" aria-label="Show photo 6 of 7">
            <img src="/photos/prenup-smile.jpg" alt="" width="1067" height="1600" loading="lazy" decoding="async" />
          </button>
          <button type="button" class="slide-thumb" data-slide="6" aria-label="Show photo 7 of 7">
            <img src="/photos/prenup-kiss.jpg" alt="" width="1067" height="1600" loading="lazy" decoding="async" />
          </button>
          </div>
        </div>
      </section>

      <section class="info-card timeline-card">
        <p class="section-label">Program</p>

        <div class="timeline-row">
          <span>Civil Wedding Ceremony</span>
          <strong>8:30 PM</strong>
        </div>
        <div class="timeline-row">
          <span>Family Blessing</span>
          <strong>4:15 PM</strong>
        </div>
        <div class="timeline-row">
          <span>Reception</span>
          <strong>5:00 PM</strong>
        </div>
        <div class="timeline-row">
          <span>Dance & Celebration</span>
          <strong>6:30 PM</strong>
        </div>
      </section>

      <section class="info-card sponsors-card mention-card">
        <p class="section-label">Special Mention</p>
        <h2>Our beloved parents</h2>
        <p class="sponsors-copy">With love and thanks to the parents who raised us and guide us still.</p>
        <div class="mention-grid">
          <div class="mention-family">
            <h3>Parents of the Groom</h3>
            <ul class="sponsor-list single">
              <li>Gemma S. Walog</li>
              <li>Roberto A. Walog</li>
            </ul>
          </div>
          <div class="mention-family">
            <h3>Parents of the Bride</h3>
            <ul class="sponsor-list single">
              <li>Lucia A. Torreon</li>
              <li>Randy O. Torreon</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="info-card sponsors-card">
        <p class="section-label">Principal Sponsors</p>
        <h2>With gratitude</h2>
        <p class="sponsors-copy">We are blessed to have these special people stand with us as we begin our life together.</p>
        <ul class="sponsor-list">
          <li>Herbert Torreon</li>
          <li>Felisa T. Avenido</li>
          <li>Carmencita T. Avenido</li>
          <li>Ma. Roen Morales</li>
          <li>Cesar Avenido</li>
          <li>Analyn Pojas &amp; Rey Pojas</li>
          <li>Lisa Pacaldo</li>
          <li>Analiza Peacock</li>
          <li>Jaime Cere</li>
          <li>Avelardo Sere</li>
          <li>Russell Deiparine</li>
          <li>Maribeth Pantoja</li>
          <li>Erwin Pantoja</li>
        </ul>
      </section>

      <section class="info-card countdown-card">
        <p class="section-label">Countdown to Forever</p>
        <div class="countdown" data-countdown>
          <div class="unit-box">
            <span data-unit="days">00</span>
            <small>Days</small>
          </div>
          <div class="unit-box">
            <span data-unit="hours">00</span>
            <small>Hours</small>
          </div>
          <div class="unit-box">
            <span data-unit="minutes">00</span>
            <small>Minutes</small>
          </div>
          <div class="unit-box">
            <span data-unit="seconds">00</span>
            <small>Seconds</small>
          </div>
        </div>
      </section>

      <section class="info-card rsvp-card">
        <p class="section-label">RSVP</p>
        <p class="rsvp-copy">We would love to celebrate with you. Kindly confirm your presence by 7th of January.</p>
        <div class="cta-row">
          <button type="button" class="primary-btn" id="confirmAttendanceBtn">Confirm Attendance</button>
          <a class="secondary-btn" href="https://www.google.com/maps/search/?api=1&query=Buyog+Ilaya%2C+Getafe%2C+Bohol" target="_blank" rel="noreferrer">Get Directions</a>
        </div>
        <p class="cta-note">Tap Confirm Attendance, then Save, to add the wedding date and time to your phone's calendar.</p>
      </section>
    </main>

    <footer class="signature reveal">
      <span>With love,</span>
      <strong><span class="sig-name">Paul Gembert S. Walog</span> <span class="sig-name">&amp; Princess A. Torreon</span></strong>
    </footer>
  </div>

  <dialog class="calendar-help" id="calendarHelp" aria-labelledby="calendarHelpTitle">
    <p class="section-label">Add to your calendar</p>
    <h3 id="calendarHelpTitle">Open this invitation in your browser</h3>
    <p>Messenger can't open your phone's calendar. Open the invitation in your browser, then tap <strong>Confirm Attendance</strong> again.</p>
    <ol>
      <li>Tap <strong>⋯</strong> at the top right of this screen.</li>
      <li>Choose <strong>Open in browser</strong> (or <strong>Open in Chrome</strong>).</li>
      <li>Tap <strong>Confirm Attendance</strong>, then <strong>Save</strong>.</li>
    </ol>
    <div class="calendar-help-actions">
      <button type="button" class="primary-btn" id="copyLinkBtn">Copy link</button>
      <button type="button" class="secondary-btn" id="calendarHelpClose">Close</button>
    </div>
  </dialog>

  <dialog class="lightbox" id="lightbox" aria-label="Photo viewer">
    <img id="lightboxImage" alt="" />
    <button type="button" class="lightbox-close" id="lightboxClose" aria-label="Close photo">&times;</button>
  </dialog>

  <audio id="bgMusic" src="/music.mp3" loop preload="none"></audio>
  <button type="button" class="music-toggle" id="musicToggle" aria-label="Play background music" aria-pressed="false">
    <span aria-hidden="true">♪</span>
  </button>
`

const countdownRoot = document.querySelector<HTMLElement>('[data-countdown]')
const dayUnit = document.querySelector<HTMLElement>('[data-unit="days"]')
const hourUnit = document.querySelector<HTMLElement>('[data-unit="hours"]')
const minuteUnit = document.querySelector<HTMLElement>('[data-unit="minutes"]')
const secondUnit = document.querySelector<HTMLElement>('[data-unit="seconds"]')
const confirmAttendanceBtn = document.querySelector<HTMLButtonElement>('#confirmAttendanceBtn')

// The event lives in public/wedding.ics; keep it in sync with targetDate above.
const calendarFileUrl = '/wedding.ics'

// Apple devices show the native "Add to Calendar" sheet when navigating to the .ics URL
// (this also works inside in-app browsers like Messenger)
const isAppleDevice = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)

const isAndroid = /Android/i.test(navigator.userAgent)

// Browsers built into apps (Messenger, Facebook, Instagram, ...) cannot open the calendar app.
// "; wv)" marks any Android in-app web view.
const isInAppBrowser = /FBAN|FBAV|FB_IAB|FB4A|Messenger|Instagram|Line\/|; wv\)/i.test(navigator.userAgent)

const weddingEndDate = new Date('2027-01-11T21:00:00+08:00')
const weddingTitle = 'Paul Gembert S. Walog & Princess A. Torreon Wedding'
const weddingLocation = 'Buyog Ilaya, Getafe, Bohol'
const weddingDetails = 'A special day of love, celebration, and unforgettable memories.'

// Computers: save the .ics, which opens in the computer's calendar (Outlook, Windows Calendar, Apple Calendar)
const downloadCalendarFile = () => {
  const link = document.createElement('a')
  link.href = calendarFileUrl
  link.download = 'gembert-princess-wedding.ics'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// Android (Chrome, Samsung Internet, ...): open the phone's own calendar app
// (Samsung, Xiaomi, Oppo, Google, ...) on a new event with the date, time and place filled in.
const openAndroidCalendar = () => {
  const extras = [
    'action=android.intent.action.INSERT',
    'type=vnd.android.cursor.item/event',
    `l.beginTime=${targetDate.getTime()}`,
    `l.endTime=${weddingEndDate.getTime()}`,
    `S.title=${encodeURIComponent(weddingTitle)}`,
    `S.eventLocation=${encodeURIComponent(weddingLocation)}`,
    `S.description=${encodeURIComponent(weddingDetails)}`,
    // Only if the phone has no calendar app at all: fall back to the calendar file
    `S.browser_fallback_url=${encodeURIComponent(new URL(calendarFileUrl, window.location.href).href)}`,
  ]
  window.location.href = `intent:#Intent;${extras.join(';')};end`
}

const calendarHelp = document.querySelector<HTMLDialogElement>('#calendarHelp')
const copyLinkBtn = document.querySelector<HTMLButtonElement>('#copyLinkBtn')

copyLinkBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(window.location.href.split('#')[0])
    copyLinkBtn.textContent = 'Link copied ✓'
  } catch {
    copyLinkBtn.textContent = window.location.host
  }
})

document.querySelector('#calendarHelpClose')?.addEventListener('click', () => calendarHelp?.close())
calendarHelp?.addEventListener('click', (event) => {
  if (event.target === calendarHelp) calendarHelp.close()
})

const addToCalendar = () => {
  if (isAndroid && isInAppBrowser) {
    // Messenger & co. show "Webpage not available" for calendar links: explain how to open the real browser
    calendarHelp?.showModal()
    return
  }

  if (isAppleDevice && navigator.maxTouchPoints > 0) {
    // iPhone / iPad: shows the Calendar app's own Add sheet, with the reminders
    window.location.href = calendarFileUrl
  } else if (isAndroid) {
    openAndroidCalendar()
  } else {
    downloadCalendarFile()
  }

  if (confirmAttendanceBtn) {
    confirmAttendanceBtn.textContent = 'Added to Calendar ✓'
  }
}

confirmAttendanceBtn?.addEventListener('click', addToCalendar)

// Update one countdown number, with a small tick animation when it changes
const setUnit = (unit: HTMLElement | null, value: number) => {
  if (!unit) return
  const text = String(value).padStart(2, '0')
  if (unit.textContent === text) return
  unit.textContent = text
  unit.classList.remove('tick')
  void unit.offsetWidth // restart the animation
  unit.classList.add('tick')
}

const updateCountdown = () => {
  const diff = targetDate.getTime() - Date.now()

  if (diff <= 0) {
    if (dayUnit && hourUnit && minuteUnit && secondUnit) {
      dayUnit.textContent = '00'
      hourUnit.textContent = '00'
      minuteUnit.textContent = '00'
      secondUnit.textContent = '00'
    }
    return
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  setUnit(dayUnit, days)
  setUnit(hourUnit, hours)
  setUnit(minuteUnit, minutes)
  setUnit(secondUnit, seconds)
}

updateCountdown()
setInterval(updateCountdown, 1000)

// Background music: start as soon as the guest scrolls, taps or presses a key.
// Browsers only allow sound after a real user gesture, so each attempt may be refused;
// we keep trying on every scroll/touch until one succeeds, then stop listening.
const bgMusic = document.querySelector<HTMLAudioElement>('#bgMusic')
const musicToggle = document.querySelector<HTMLButtonElement>('#musicToggle')

const setMusicState = (playing: boolean) => {
  musicToggle?.classList.toggle('playing', playing)
  musicToggle?.setAttribute('aria-pressed', String(playing))
  musicToggle?.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music')
}

const autoStartEvents = ['scroll', 'wheel', 'touchstart', 'touchend', 'pointerdown', 'keydown'] as const
let autoStartDone = false

const stopAutoStart = () => {
  autoStartDone = true
  autoStartEvents.forEach((name) => window.removeEventListener(name, startMusicOnInteraction))
}

const playMusic = () => {
  if (!bgMusic) return
  bgMusic.volume = 0.5
  bgMusic
    .play()
    .then(() => {
      setMusicState(true)
      stopAutoStart()
    })
    .catch(() => setMusicState(false))
}

function startMusicOnInteraction(event: Event) {
  if (autoStartDone || !bgMusic?.paused) return
  // The toggle button handles its own click
  if (musicToggle?.contains(event.target as Node)) return
  playMusic()
}

autoStartEvents.forEach((name) =>
  window.addEventListener(name, startMusicOnInteraction, { passive: true, capture: true }),
)

musicToggle?.addEventListener('click', () => {
  if (!bgMusic) return
  if (bgMusic.paused) {
    playMusic()
  } else {
    // Guest chose to pause: don't auto-restart on later scrolls
    stopAutoStart()
    bgMusic.pause()
    setMusicState(false)
  }
})

// Photo entrance: each photo fades into focus, one after another, when the gallery scrolls into view
const photoGrid = document.querySelector<HTMLDivElement>('.photo-grid')
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (photoGrid && 'IntersectionObserver' in window && !prefersReducedMotion) {
  photoGrid.classList.add('animate')
  const photoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        photoObserver.unobserve(entry.target)
        // Wait for the picture itself, so guests never see an empty frame fade in
        const img = entry.target.querySelector('img')
        const show = () => entry.target.classList.add('in-view')
        if (!img || (img.complete && img.naturalWidth > 0)) {
          show()
        } else {
          img.addEventListener('load', show, { once: true })
          img.addEventListener('error', show, { once: true })
          // Safety net: never leave a photo hidden on a slow connection
          window.setTimeout(show, 2500)
        }
      })
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
  )
  photoGrid.querySelectorAll('.photo').forEach((photo) => photoObserver.observe(photo))
}

// Photo viewer: tap a photo to see it larger
const lightbox = document.querySelector<HTMLDialogElement>('#lightbox')
const lightboxImage = document.querySelector<HTMLImageElement>('#lightboxImage')

document.querySelectorAll<HTMLButtonElement>('[data-photo]').forEach((photo) => {
  photo.addEventListener('click', () => {
    if (!lightbox || !lightboxImage) return
    lightboxImage.src = photo.dataset.photo ?? ''
    lightboxImage.alt = photo.querySelector('img')?.alt ?? ''
    lightbox.showModal()
  })
})

document.querySelector('#lightboxClose')?.addEventListener('click', () => lightbox?.close())
// Clicking the dark backdrop (outside the photo) also closes it
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close()
})

const petals = document.querySelector<HTMLDivElement>('.petals')

for (let index = 0; index < 18; index += 1) {
  const petal = document.createElement('span')
  petal.className = 'petal'
  petal.style.left = `${Math.random() * 100}%`
  petal.style.animationDelay = `${(index * 0.35).toFixed(2)}s`
  petal.style.animationDuration = `${(5 + Math.random() * 6).toFixed(2)}s`
  const size = 10 + Math.random() * 16
  petal.style.width = `${size}px`
  petal.style.height = `${size * 1.2}px`
  petal.style.opacity = `${(0.45 + Math.random() * 0.55).toFixed(2)}`
  petals?.appendChild(petal)
}

const reveals = document.querySelectorAll<HTMLElement>('.reveal')
revealElements()

function revealElements() {
  reveals.forEach((element, index) => {
    element.style.animationDelay = `${index * 0.2}s`
    element.classList.add('visible')
  })
}

if (countdownRoot) {
  countdownRoot.setAttribute('aria-live', 'polite')
}

// Motion: sections and their items glide in as the guest scrolls to them
const motionAllowed =
  'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (motionAllowed) {
  document.documentElement.classList.add('motion')

  const revealTargets = document.querySelectorAll<HTMLElement>(
    '.info-card, .timeline-row, .mention-family, .sponsor-list li, .unit-box, .cta-row > *',
  )

  // Stagger items that share a parent (sponsor names, timeline rows, countdown boxes...)
  revealTargets.forEach((element) => {
    element.classList.add('scroll-reveal')
    const siblings = Array.from(element.parentElement?.children ?? []).filter((child) =>
      child.classList.contains('scroll-reveal'),
    )
    element.style.setProperty('--i', String(siblings.indexOf(element)))
  })

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-in')
        revealObserver.unobserve(entry.target)
      })
    },
    { threshold: 0.08, rootMargin: '0px 0px -20px 0px' },
  )
  revealTargets.forEach((element) => revealObserver.observe(element))
}

// Photo slideshow: crossfade, arrows, thumbnails, swipe and gentle autoplay
const slideshow = document.querySelector<HTMLElement>('[data-slideshow]')

if (slideshow) {
  const slides = Array.from(slideshow.querySelectorAll<HTMLElement>('.slide'))
  const thumbs = Array.from(slideshow.querySelectorAll<HTMLButtonElement>('.slide-thumb'))
  const counter = slideshow.querySelector<HTMLElement>('[data-slide-current]')
  const progress = slideshow.querySelector<HTMLElement>('.slide-progress span')
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const autoplayDelay = 5000
  let current = 0
  let timer: number | undefined

  const restartProgress = () => {
    if (!progress || reducedMotion) return
    progress.style.animation = 'none'
    void progress.offsetWidth
    progress.style.animation = `slideProgress ${autoplayDelay}ms linear forwards`
  }

  const show = (index: number) => {
    current = (index + slides.length) % slides.length
    slides.forEach((slide, i) => {
      const active = i === current
      slide.classList.toggle('active', active)
      slide.setAttribute('aria-hidden', String(!active))
      slide.querySelector('button')?.setAttribute('tabindex', active ? '0' : '-1')
    })
    thumbs.forEach((thumb, i) => {
      thumb.classList.toggle('active', i === current)
      if (i === current) thumb.setAttribute('aria-current', 'true')
      else thumb.removeAttribute('aria-current')
    })
    // Keep the active thumbnail in view by scrolling only the thumbnail row (never the page)
    const thumbRow = thumbs[current]?.parentElement
    const activeThumb = thumbs[current]
    if (thumbRow && activeThumb) {
      thumbRow.scrollTo({
        left: activeThumb.offsetLeft - (thumbRow.clientWidth - activeThumb.clientWidth) / 2,
        behavior: reducedMotion ? 'auto' : 'smooth',
      })
    }
    if (counter) counter.textContent = String(current + 1).padStart(2, '0')
    restartProgress()
  }

  const stop = () => window.clearInterval(timer)
  const start = () => {
    stop()
    if (reducedMotion) return
    restartProgress()
    timer = window.setInterval(() => show(current + 1), autoplayDelay)
  }
  const go = (index: number) => {
    show(index)
    start()
  }

  slideshow.querySelector('.slide-prev')?.addEventListener('click', () => go(current - 1))
  slideshow.querySelector('.slide-next')?.addEventListener('click', () => go(current + 1))
  thumbs.forEach((thumb) => thumb.addEventListener('click', () => go(Number(thumb.dataset.slide))))

  slideshow.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') go(current - 1)
    if (event.key === 'ArrowRight') go(current + 1)
  })

  // Swipe left/right on phones
  let touchStartX = 0
  const stage = slideshow.querySelector<HTMLElement>('.slide-stage')
  stage?.addEventListener('touchstart', (event) => {
    touchStartX = event.touches[0].clientX
  }, { passive: true })
  stage?.addEventListener('touchend', (event) => {
    const distance = event.changedTouches[0].clientX - touchStartX
    if (Math.abs(distance) > 40) go(current + (distance < 0 ? 1 : -1))
  })

  // Pause while the guest hovers, while a photo is open, or when the tab is hidden
  slideshow.addEventListener('mouseenter', stop)
  slideshow.addEventListener('mouseleave', start)
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()))
  lightbox?.addEventListener('close', start)
  slideshow.querySelectorAll('.slide-photo').forEach((photo) => photo.addEventListener('click', stop))

  start()
}
