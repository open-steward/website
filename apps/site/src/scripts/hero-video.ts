// The home page's product video (components/HeroVideo.astro).
//
// The silent loop plays while it is on screen, unless the visitor prefers reduced motion (then
// the poster stays and nothing downloads) or has paused it. "Watch with sound" swaps in the full
// version, with the browser's own controls and captions.

const figure = document.querySelector<HTMLElement>('[data-hero-video]')
const loop = figure?.querySelector<HTMLVideoElement>('[data-hero-loop]')
const full = figure?.querySelector<HTMLVideoElement>('[data-hero-full]')
const actions = figure?.querySelector<HTMLElement>('[data-hero-actions]')
const watch = figure?.querySelector<HTMLAnchorElement>('[data-hero-watch]')
const pause = figure?.querySelector<HTMLButtonElement>('[data-hero-pause]')

if (loop && full && actions && watch && pause) {
  let wanted = !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // A browser may refuse to play (data saver, no H.264): the poster stays, which is fine.
  const play = (): void => {
    if (loop.error) loop.load() // a download that broke off: start it again
    void loop.play().catch(() => {})
  }
  const label = (): void => {
    pause.textContent = loop.paused ? 'Play' : 'Pause'
  }

  // The button appears once there is something to pause, or to start under reduced motion.
  pause.hidden = wanted || loop.canPlayType('video/mp4; codecs="avc1.640028"') === ''
  label()
  let onScreen = true
  loop.addEventListener('playing', () => {
    pause.hidden = false
    label()
    if (!onScreen) loop.pause()
  })
  loop.addEventListener('pause', label)

  pause.addEventListener('click', () => {
    wanted = loop.paused
    if (wanted) play()
    else loop.pause()
    label()
  })

  new IntersectionObserver(
    ([entry]) => {
      onScreen = entry?.isIntersecting ?? false
      if (onScreen && wanted && !loop.hidden) play()
      // Scrolled past before it started: let it load, since WebKit drops the download on a pause.
      else if (loop.currentTime > 0) loop.pause()
    },
    { threshold: 0.25 },
  ).observe(loop)

  watch.addEventListener('click', (event) => {
    // A new tab or window still gets the file itself.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    wanted = false
    loop.pause()
    loop.hidden = true
    actions.hidden = true
    full.hidden = false
    // WebKit does not turn on a <track default> by itself here.
    const captions = full.textTracks[0]
    if (captions) captions.mode = 'showing'
    full.focus()
    void full.play().catch(() => {})
  })
}
