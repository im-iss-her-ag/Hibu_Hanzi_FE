// A sentence from the dictionary, verbatim, with every Han glyph in the Han face and in its own colour.
import { Fragment } from 'react'
import './han.css'

const HAN_RUN = /(\p{Script=Han}+|[⺀-⻿⼀-⿟]+)/u

/** `order`: glyphs that already have a colour (the pieces on the board). */
export function HanText({ text, order = [] }: { text: string; order?: readonly string[] }) {
  const seen = [...order]
  return (
    <>
      {text.split(HAN_RUN).map((chunk, i) => {
        if (i % 2 === 0) return <Fragment key={i}>{chunk}</Fragment>
        if (!seen.includes(chunk)) seen.push(chunk)
        return (
          <span key={i} className="tr-show-glyph" data-c={seen.indexOf(chunk) % 4} lang="zh-Hans">
            {chunk}
          </span>
        )
      })}
    </>
  )
}
