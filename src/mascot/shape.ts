// Mực's outline in a 120 x 130 box. The only drawing of the body: Muc.tsx (first load) and soul/rig.tsx (the full
// cast of faces) both use it, so swapping one for the other cannot be seen.
export const BODY = 'M60 5c6 0 10.5 5 16 14 12 19 21 33 21 52 0 22-16 34-37 34S23 93 23 71c0-19 9-33 21-52C49.5 10 54 5 60 5Z'
export const FIN_L = 'M44 21C33 15 19 19 13 31c-2 4 0 8 4 9 9 2 17 0 23-5Z'
export const FIN_R = 'M76 21c11-6 25-2 31 10 2 4 0 8-4 9-9 2-17 0-23-5Z'
export const LEGS = ['M36 97c-1 9-6 12-9 18', 'M48 101c0 9-3 13-4 20', 'M60 102v22', 'M72 101c0 9 3 13 4 20', 'M84 97c1 9 6 12 9 18']

/** [path, tip x, tip y]. The tip is the round paddle at the end of the arm. */
export type Arm = readonly [string, number, number]
export const DOWN_L: Arm = ['M29 84C18 87 13 93 12 101', 12, 102]
export const DOWN_R: Arm = ['M91 84c11 3 16 9 17 17', 108, 102]
export const UP_L: Arm = ['M29 82C16 80 9 70 9 57', 9, 55]
export const UP_R: Arm = ['M91 82c13-2 20-12 20-25', 111, 55]
export const CHIN_R: Arm = ['M90 88c8 5 6 12-6 9-4-1-7-3-9-5', 74, 91]
export const CHEEK_L: Arm = ['M29 82C19 80 15 84 21 88c4 3 9 3 13 1', 35, 88]
export const CHEEK_R: Arm = ['M91 82c10-2 14 2 8 6-4 3-9 3-13 1', 85, 88]
export const PEN_R: Arm = ['M91 83c10-1 16-6 18-14', 109, 68]
