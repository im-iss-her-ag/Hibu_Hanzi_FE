// Drawn here: importing the library's chevrons from this side splits them into one more file on the first load.
export const Chevron = ({ back = false, size = 20 }: { back?: boolean; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={back ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
  </svg>
)
