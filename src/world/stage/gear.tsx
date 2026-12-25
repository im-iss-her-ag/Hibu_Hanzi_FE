// What the weather gives them: a leaf over the head, an oil-paper umbrella, a cap of snow. Box 120 x 130, over the squid.
export type Gear = 'leaf' | 'paper' | 'snow' | null

export function GearPart({ gear }: { gear: Gear }) {
  if (!gear) return null
  return (
    <svg className="w-gear" viewBox="0 0 120 130" aria-hidden="true">
      {gear === 'leaf' ? (
        <g>
          <path className="w-stalk" d="M100 98C108 60 98 10 74-22" />
          <path className="w-leaf" d="M74-24C40-52-12-34-24 4c14-6 22-2 30 4 10-8 22-8 32 0 10-8 24-8 34-1 10-8 22-7 32 1 8-7 20-6 30 0C130-26 104-44 74-24Z" />
          <path className="w-vein" d="M74-24C50-24 20-14-2 4M74-24C62-14 48-2 40 6M74-24c2 10 4 20 2 30M74-24c14 8 26 18 34 30" />
        </g>
      ) : gear === 'paper' ? (
        <g>
          <path className="w-stalk" d="M102 98 92-34" />
          <path className="rig-red" d="M92-40C54-46 14-22 6 10q12-9 24-2 10-9 24-3 10-9 24-4 12-8 24-1 10-7 22 1 10-6 22 2C146-20 124-40 92-40Z" />
          <path className="w-rib" d="M92-39C72-28 58-12 54 4M92-39C88-24 80-8 78 0M92-39c4 14 10 28 10 38M92-39c16 10 28 26 32 41M92-39C62-34 40-14 30 7" />
        </g>
      ) : (
        <path className="w-snowcap" d="M34 22C38 8 48-4 60-4s22 12 26 26c-4 5-8 0-13 3-5 3-9-1-13 1-5 2-9-2-14-1-5 1-9 0-12-3Z" />
      )}
    </svg>
  )
}
