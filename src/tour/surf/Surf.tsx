// "Mực lướt thanh": say a word and Mực rides its tones. Fills its parent.
import { useEffect } from 'react'
import { useSurf } from '../../voice/surf/useSurf'
import { refuseMic } from '../course/mic'
import { SurfView } from './SurfView'
import type { SurfProps } from './types'

export function Surf(props: SurfProps) {
  const session = useSurf({ hanzi: props.hanzi, pinyin: props.pinyin })
  const refused = session.error?.code === 'permission-denied'
  useEffect(() => {
    if (refused) refuseMic() // lessons then stop offering it
  }, [refused])
  return <SurfView {...props} session={session} />
}
