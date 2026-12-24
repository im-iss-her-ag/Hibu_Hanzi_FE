// A browser that blocks site data throws on the mere mention of localStorage. Then the visit runs on a stand-in that
// lasts until the tab closes. Import this before anything that reads storage.
try {
  void window.localStorage
} catch {
  const kept = new Map<string, string>()
  const stand: Storage = {
    get length() {
      return kept.size
    },
    key: (i) => [...kept.keys()][i] ?? null,
    getItem: (k) => kept.get(k) ?? null,
    setItem: (k, v) => void kept.set(k, String(v)),
    removeItem: (k) => void kept.delete(k),
    clear: () => kept.clear(),
  }
  Object.defineProperty(window, 'localStorage', { value: stand, configurable: true })
}

export {}
