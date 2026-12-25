// Whether to offer "Cài Mực", and how. Only on the document of muc.html: on any other, what the browser would
// install is the lessons.

/** The event Chromium fires when the page can be installed (not in the DOM typings). */
export interface InstallPrompt extends Event {
  prompt(): Promise<unknown>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export interface InstallState {
  /** The document carries Mực's manifest. */
  own: boolean
  /** Already running as an installed app. */
  installed: boolean
  /** Somebody said no. */
  dismissed: boolean
  /** The browser is ready to install at a press. */
  prompt: boolean
  userAgent: string
  touchPoints: number
}

/** iOS has no prompt: it takes two steps by hand. In-app browsers and other iOS browsers are left alone. */
export function isIosSafari(userAgent: string, touchPoints: number): boolean {
  const ios = /iPad|iPhone|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && touchPoints > 1)
  return ios && /Version\/.*Safari\//.test(userAgent) && !/CriOS|FxiOS|EdgiOS|OPiOS|FBAN|FBAV|Instagram|Zalo|Line\//.test(userAgent)
}

export function offer(s: InstallState): 'button' | 'ios' | null {
  if (!s.own || s.installed || s.dismissed) return null
  if (s.prompt) return 'button'
  return isIosSafari(s.userAgent, s.touchPoints) ? 'ios' : null
}
