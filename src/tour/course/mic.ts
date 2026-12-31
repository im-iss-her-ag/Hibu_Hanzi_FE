/** Someone who refused the microphone is not asked to practise aloud again this session. */
let refused = false

export const micRefused = () => refused
export const refuseMic = () => {
  refused = true
}

/** Follows the browser's own record of the answer, where it keeps one (nothing is opened or asked). */
export function watchMic() {
  if (typeof navigator === 'undefined') return
  navigator.permissions?.query({ name: 'microphone' as PermissionName }).then(
    (status) => {
      const read = () => {
        if (status.state === 'denied') refused = true
      }
      read()
      status.addEventListener('change', read)
    },
    () => {}, // this browser cannot say
  )
}
