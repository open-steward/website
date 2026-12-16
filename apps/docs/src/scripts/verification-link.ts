// A link to the Verification section (the product README's "Adapter verification", a docs search
// hit) opens the catalogue on its Verified filter, so the cards drawn above the section are the few
// verified adapters, not a page of all 1,500. The catalogue reads its filter from a #status= hash
// when its data arrives: this runs first, lends it #status=verified, then puts #verification back
// once the cards are drawn and shows the section, as the link asked.
const PLACE = '#verification'

if (location.hash === PLACE) {
  const here = location.pathname + location.search
  history.replaceState(history.state, '', `${here}#status=verified`)
  const count = document.getElementById('count')
  const restore = () => {
    observer.disconnect()
    history.replaceState(history.state, '', here + PLACE)
    document.getElementById('verification')?.scrollIntoView()
  }
  // The catalogue writes its count line on every render: the first write means it has read the hash.
  const observer = new MutationObserver(restore)
  if (count) observer.observe(count, { childList: true, characterData: true, subtree: true })
  else restore()
}
