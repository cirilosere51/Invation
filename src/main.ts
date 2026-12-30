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
        <div class="editorial">
          <div class="ed-feature">
            <button type="button" class="ed-photo ed-banner" style="--pos: center 10%" data-photo="/photos/prenup-featured.jpg" aria-label="View photo: Princess seated with Gembert standing behind her, both smiling, holding a white bouquet">
              <img src="/photos/prenup-featured.jpg" alt="Princess seated with Gembert standing behind her, both smiling, holding a white bouquet" width="1067" height="1600" loading="lazy" decoding="async" />
            </button>
          </div>
          <div class="ed-mosaic">
            <button type="button" class="ed-photo ed-tall" style="--pos: center 30%" data-photo="/photos/prenup-embrace.jpg" aria-label="View photo: Princess and Gembert embracing and smiling at each other">
              <img src="/photos/prenup-embrace.jpg" alt="Princess and Gembert embracing and smiling at each other" width="1067" height="1600" loading="lazy" decoding="async" />
            </button>
            <button type="button" class="ed-photo " style="--pos: center 38%" data-photo="/photos/prenup-bride.jpg" aria-label="View photo: Princess in a white dress and floral crown, holding a white bouquet">
              <img src="/photos/prenup-bride.jpg" alt="Princess in a white dress and floral crown, holding a white bouquet" width="1067" height="1600" loading="lazy" decoding="async" />
            </button>
            <button type="button" class="ed-photo " style="--pos: center 30%" data-photo="/photos/prenup-kiss.jpg" aria-label="View photo: Gembert and Princess sharing a kiss behind a white bouquet">
              <img src="/photos/prenup-kiss.jpg" alt="Gembert and Princess sharing a kiss behind a white bouquet" width="1067" height="1600" loading="lazy" decoding="async" />
            </button>
          </div>
          <span class="ed-flourish" aria-hidden="true"></span>
          <div class="ed-mosaic ed-mosaic-flip">
            <button type="button" class="ed-photo ed-tall" style="--pos: center 40%" data-photo="/photos/prenup-smile.jpg" aria-label="View photo: Gembert and Princess smiling together on a chair, bouquet raised">
              <img src="/photos/prenup-smile.jpg" alt="Gembert and Princess smiling together on a chair, bouquet raised" width="1067" height="1600" loading="lazy" decoding="async" />
            </button>
            <button type="button" class="ed-photo " style="--pos: center 28%" data-photo="/photos/prenup-hug.jpg" aria-label="View photo: Princess hugging Gembert from behind, both wearing playful sunglasses">
              <img src="/photos/prenup-hug.jpg" alt="Princess hugging Gembert from behind, both wearing playful sunglasses" width="1067" height="1600" loading="lazy" decoding="async" />
            </button>
            <button type="button" class="ed-photo " style="--pos: center 40%" data-photo="/photos/prenup-bouquet.jpg" aria-label="View photo: Princess seated on Gembert's lap, holding a white bouquet above his head">
              <img src="/photos/prenup-bouquet.jpg" alt="Princess seated on Gembert's lap, holding a white bouquet above his head" width="1067" height="1600" loading="lazy" decoding="async" />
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
    <p><span data-app-name>Messenger</span> can't open your phone's calendar. Tap <strong>Open in <span data-browser>Chrome</span></strong>, then <strong>Add to Calendar</strong> and <strong data-save-word>Save</strong>.</p>
    <div class="calendar-help-actions">
      <a class="primary-btn" id="openChromeBtn" href="#">Open in Chrome</a>
    </div>
    <p class="calendar-help-alt">If <span data-browser>Chrome</span> doesn't open: tap <strong>⋯</strong> at the top right, choose <strong>Open in <span data-browser-menu>browser</span></strong>, then tap <strong>Confirm Attendance</strong> again.</p>
    <div class="calendar-help-actions">
      <button type="button" class="secondary-btn" id="copyLinkBtn">Copy link</button>
      <button type="button" class="secondary-btn" id="calendarHelpClose">Close</button>
    </div>
  </dialog>

  <dialog class="calendar-help" id="desktopHelp" aria-labelledby="desktopHelpTitle">
    <p class="section-label">Add to your calendar</p>
    <h3 id="desktopHelpTitle">Open this invitation on your phone</h3>
    <p>To add the wedding and its reminders to your phone's calendar, open this invitation on your phone and tap <strong>Confirm Attendance</strong>.</p>
    <div class="calendar-help-actions">
      <button type="button" class="secondary-btn" id="desktopDownload">Add to this computer instead</button>
      <button type="button" class="secondary-btn" id="desktopHelpClose">Close</button>
    </div>
  </dialog>

  <dialog class="calendar-help" id="calendarPrompt" aria-labelledby="calendarPromptTitle">
    <p class="section-label">Add to your calendar</p>
    <h3 id="calendarPromptTitle">Save the date on your phone</h3>
    <p>Tap <strong>Add to Calendar</strong>, then <strong data-save-word>Save</strong>, to add the wedding date and time to your phone's calendar.</p>
    <div class="calendar-help-actions">
      <button type="button" class="primary-btn" id="calendarPromptAdd">Add to Calendar</button>
      <button type="button" class="secondary-btn" id="calendarPromptClose">Not now</button>
    </div>
  </dialog>

  <dialog class="lightbox" id="lightbox" aria-label="Photo viewer">
    <img id="lightboxImage" alt="" />
    <button type="button" class="lightbox-close" id="lightboxClose" aria-label="Close photo">&times;</button>
  </dialog>

  <div class="song-player" id="songPlayer" aria-hidden="true">
    <div class="song-player-frame"><div id="ytPlayer"></div></div>
  </div>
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

// Also catches Android phones with "Desktop site" switched on (they report Linux + touch screen)
const isAndroid =
  /Android/i.test(navigator.userAgent) ||
  (/Linux/.test(navigator.userAgent) && !/CrOS/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)

const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)

// Browsers built into apps (Messenger, Facebook, Instagram, ...) cannot open the calendar app.
// "; wv)" marks any Android in-app web view.
// On iPhone, only Safari opens the Calendar app's Add screen. Chrome, Firefox, Edge, ... (CriOS,
// FxiOS, EdgiOS) download the file instead, and app web views have no "Safari/" token: all of
// these get the one-tap "Open in Safari" jump.
const isInAppBrowser =
  /FBAN|FBAV|FB_IAB|FB4A|Messenger|Instagram|Line\/|; wv\)/i.test(navigator.userAgent) ||
  (isIOS && (!/Safari\//.test(navigator.userAgent) || /CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(navigator.userAgent)))

const isOtherIOSBrowser = isIOS && /CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(navigator.userAgent)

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
const desktopHelp = document.querySelector<HTMLDialogElement>('#desktopHelp')
document.querySelector('#desktopDownload')?.addEventListener('click', () => {
  desktopHelp?.close()
  downloadCalendarFile()
})
document.querySelector('#desktopHelpClose')?.addEventListener('click', () => desktopHelp?.close())
desktopHelp?.addEventListener('click', (event) => {
  if (event.target === desktopHelp) desktopHelp.close()
})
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
  if ((isAndroid || isIOS) && isInAppBrowser) {
    // Messenger & co. can't open the phone's calendar: offer a one-tap jump to Chrome / Safari
    calendarHelp?.showModal()
    return
  }

  if (isIOS || (isAppleDevice && navigator.maxTouchPoints > 0)) {
    // iPhone / iPad: shows the Calendar app's own Add sheet, with the reminders
    window.location.href = calendarFileUrl
  } else if (isAndroid) {
    openAndroidCalendar()
  } else {
    // Computer: there is no phone calendar here, so explain instead of silently downloading a file
    desktopHelp?.showModal()
    return
  }

  if (confirmAttendanceBtn) {
    confirmAttendanceBtn.textContent = 'Added to Calendar ✓'
  }
}

confirmAttendanceBtn?.addEventListener('click', addToCalendar)

// Messenger & co.: jump straight to Chrome (Android) or Safari (iPhone). The ?calendar=1 flag
// makes the invitation offer the one-tap Add to Calendar prompt as soon as the browser opens it.
const openChromeBtn = document.querySelector<HTMLAnchorElement>('#openChromeBtn')
if (openChromeBtn) {
  const target = new URL(window.location.href)
  target.hash = ''
  target.searchParams.set('calendar', '1')
  const path = `${target.host}${target.pathname}${target.search}`
  if (isIOS) {
    // iOS 17+: x-safari-https:// opens the page in Safari from any app
    openChromeBtn.href = `x-safari-https://${path}`
    openChromeBtn.textContent = 'Open in Safari'
    document.querySelectorAll('[data-browser]').forEach((el) => (el.textContent = 'Safari'))
    document.querySelectorAll('[data-browser-menu]').forEach((el) => (el.textContent = 'external browser'))
    document.querySelectorAll('[data-save-word]').forEach((el) => (el.textContent = 'Add'))
    if (isOtherIOSBrowser) {
      document.querySelectorAll('[data-app-name]').forEach((el) => (el.textContent = 'This browser'))
    }
  } else {
    openChromeBtn.href = `intent://${path}#Intent;scheme=https;package=com.android.chrome;end`
  }
}

const calendarPrompt = document.querySelector<HTMLDialogElement>('#calendarPrompt')
document.querySelector('#calendarPromptAdd')?.addEventListener('click', () => {
  calendarPrompt?.close()
  addToCalendar()
})
document.querySelector('#calendarPromptClose')?.addEventListener('click', () => calendarPrompt?.close())
calendarPrompt?.addEventListener('click', (event) => {
  if (event.target === calendarPrompt) calendarPrompt.close()
})

const pageUrl = new URL(window.location.href)
if (pageUrl.searchParams.has('calendar')) {
  pageUrl.searchParams.delete('calendar')
  history.replaceState(null, '', pageUrl.pathname + pageUrl.search + pageUrl.hash)
  if (!isInAppBrowser) calendarPrompt?.showModal()
}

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

// Background music: "Wedding Entrance X Beautiful In White" (piano cover) played through
// YouTube's player, kept invisible behind the page; the ♪ button is the only control.
// It starts as soon as the guest scrolls, taps or presses a key; the ♪ button pauses and resumes.
const songVideoId = '7rc2y2P5BgQ'

type YTPlayer = {
  playVideo: () => void
  pauseVideo: () => void
  setVolume: (volume: number) => void
}
type YTNamespace = {
  Player: new (
    element: string | HTMLElement,
    options: {
      videoId: string
      width?: string
      height?: string
      playerVars?: Record<string, string | number>
      events?: {
        onReady?: () => void
        onStateChange?: (event: { data: number }) => void
      }
    },
  ) => YTPlayer
  PlayerState: { PLAYING: number; PAUSED: number; ENDED: number }
}
declare global {
  interface Window {
    YT?: YTNamespace
    onYouTubeIframeAPIReady?: () => void
  }
}

const musicToggle = document.querySelector<HTMLButtonElement>('#musicToggle')
const songPlayer = document.querySelector<HTMLDivElement>('#songPlayer')
let ytPlayer: YTPlayer | null = null
let ytReady = false
let playRequested = false
let musicPlaying = false

const setMusicState = (playing: boolean) => {
  musicPlaying = playing
  musicToggle?.classList.toggle('playing', playing)
  musicToggle?.setAttribute('aria-pressed', String(playing))
  musicToggle?.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music')
}

const autoStartEvents = ['scroll', 'wheel', 'touchstart', 'touchend', 'pointerdown', 'keydown'] as const
let autoStartDone = false

const stopAutoStart = () => {
  autoStartDone = true
  autoStartEvents.forEach((name) => window.removeEventListener(name, startMusicOnInteraction, { capture: true }))
}

const playMusic = () => {
  playRequested = true
  if (ytPlayer && ytReady) {
    ytPlayer.setVolume(50)
    ytPlayer.playVideo()
  }
}

const pauseMusic = () => {
  playRequested = false
  ytPlayer?.pauseVideo()
  setMusicState(false)
}

window.onYouTubeIframeAPIReady = () => {
  if (!window.YT) return
  const states = window.YT.PlayerState
  ytPlayer = new window.YT.Player('ytPlayer', {
    videoId: songVideoId,
    width: '100%',
    height: '100%',
    playerVars: { playsinline: 1, loop: 1, playlist: songVideoId, rel: 0, modestbranding: 1 },
    events: {
      onReady: () => {
        ytReady = true
        if (playRequested) playMusic()
      },
      onStateChange: ({ data }) => {
        if (data === states.PLAYING) {
          setMusicState(true)
          stopAutoStart()
        } else if (data === states.PAUSED || data === states.ENDED) {
          setMusicState(false)
        }
      },
    },
  })
}

const ytScript = document.createElement('script')
ytScript.src = 'https://www.youtube.com/iframe_api'
ytScript.async = true
document.head.appendChild(ytScript)

function startMusicOnInteraction(event: Event) {
  if (autoStartDone || musicPlaying) return
  // The toggle button and the player handle their own taps
  const target = event.target as Node
  if (musicToggle?.contains(target) || songPlayer?.contains(target)) return
  playMusic()
}

autoStartEvents.forEach((name) =>
  window.addEventListener(name, startMusicOnInteraction, { passive: true, capture: true }),
)

musicToggle?.addEventListener('click', () => {
  if (musicPlaying) {
    // Guest chose to pause: don't auto-restart on later scrolls
    stopAutoStart()
    pauseMusic()
  } else {
    playMusic()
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
    '.info-card, .timeline-row, .mention-family, .sponsor-list li, .unit-box, .cta-row > *, .ed-photo, .ed-flourish',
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
