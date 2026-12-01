import { useEffect, useState } from 'react'

// rail: >=1200 permanent column. drawer: 768-1199 left overlay. sheet: <768, and landscape phones
// (short + coarse pointer): phone shell (tab bar, Kho chữ view). In landscape the tab bar docks into the header.
const LANDSCAPE_PHONE = '(max-height: 500px) and (pointer: coarse)'
export type ShellMode = 'rail' | 'drawer' | 'sheet'

const read = (): ShellMode => {
  if (typeof window === 'undefined') return 'rail'
  if (window.matchMedia(LANDSCAPE_PHONE).matches && !window.matchMedia('(min-width: 1200px)').matches) return 'sheet'
  if (window.matchMedia('(min-width: 1200px)').matches) return 'rail'
  return window.matchMedia('(min-width: 768px)').matches ? 'drawer' : 'sheet'
}

export function useShellMode(): ShellMode {
  const [mode, setMode] = useState<ShellMode>(read)
  useEffect(() => {
    const queries = [window.matchMedia('(min-width: 1200px)'), window.matchMedia('(min-width: 768px)'), window.matchMedia(LANDSCAPE_PHONE)]
    const update = () => setMode(read())
    queries.forEach((q) => q.addEventListener('change', update))
    update()
    return () => queries.forEach((q) => q.removeEventListener('change', update))
  }, [])
  return mode
}
