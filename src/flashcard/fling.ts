// A card that has been answered leaves as a lifeless copy of itself. The deck has already moved on, so the next
// card takes input while this one is still in the air.
import { prefersReducedMotion } from '../hooks/useSwipe'

interface Options {
  remembered: boolean
  /** Speed of the releasing hand in px/ms; 0 for buttons and keys. */
  speed?: number
  /** The card goes to the back of the queue: slide it under the stack instead of throwing it away. */
  under: boolean
}

export function fling(card: HTMLElement | null, deck: HTMLElement | null, { remembered, speed = 0, under }: Options): void {
  if (!card || !deck || prefersReducedMotion() || document.hidden || !('animate' in card)) return
  const box = deck.getBoundingClientRect()
  const ghost = card.cloneNode(true) as HTMLElement
  ghost.classList.add('fc-ghost')
  ghost.setAttribute('aria-hidden', 'true')
  ghost.inert = true
  // The word being asked is the live card's alone: the copy must not answer to the same selector.
  ghost.querySelector('.fc-front-han')?.classList.replace('fc-front-han', 'fc-ghost-han')
  const way = remembered ? 1 : -1
  ghost.style.setProperty('--lean', String(way))
  const from = card.style.transform || 'translateX(0px) rotate(0deg)'
  // Hammering the keys must not pile up cards in the air.
  document.querySelectorAll('.fc-ghost').forEach((old, i, all) => { if (i < all.length - 2) old.remove() })
  const done = () => ghost.remove()
  // A copy starts unscrolled: keep the card back where the reader left it.
  const keepScroll = () => {
    const read = card.querySelector('.fc-back')?.scrollTop
    const back = ghost.querySelector('.fc-back')
    if (read && back) back.scrollTop = read
  }

  if (under) {
    deck.append(ghost)
    keepScroll()
    const aside = `translateX(${way * box.width * 0.66}px) rotate(${way * 11}deg)`
    ghost.animate([{ transform: from }, { transform: aside }], { duration: 190, easing: 'cubic-bezier(.3,.6,.3,1)', fill: 'forwards' })
      .finished.then(() => {
        ghost.style.zIndex = '0'
        return ghost.animate(
          [{ transform: aside, opacity: 1 }, { transform: 'translate(0px, 26px) rotate(0deg) scale(0.9)', opacity: 0 }],
          { duration: 230, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' },
        ).finished
      })
      .then(done, done)
    return
  }
  // Thrown away: on the page itself, so the last card still flies while the test comes in.
  Object.assign(ghost.style, { position: 'fixed', left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px` })
  document.body.append(ghost)
  keepScroll()
  const far = box.width * 1.15
  const duration = Math.min(240, Math.max(170, far / Math.max(speed, 1.8)))
  ghost.animate(
    [
      { transform: from, opacity: 1 },
      { opacity: 1, offset: 0.55 },
      { transform: `translate(${way * far}px, -24px) rotate(${way * 22}deg)`, opacity: 0 },
    ],
    { duration, easing: 'cubic-bezier(.3,.5,.6,1)', fill: 'forwards' },
  ).finished.then(done, done)
}
