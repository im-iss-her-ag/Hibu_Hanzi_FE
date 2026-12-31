// A thing in the land was tapped: the page of the character it stands for.
import { CharSheet, type CharSheetProps } from './char/CharSheet'

export function Peek(props: Omit<CharSheetProps, 'start'>) {
  return <CharSheet key={props.hanzi} {...props} />
}
