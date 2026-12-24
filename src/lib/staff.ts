/** The five staff lines, as SVG paths. Desktop drawings are 1280 wide; the first and last strokes run past the window. */
const five = [0, 1, 2, 3, 4]
const draw = (line: (i: number, k: number) => string) => five.map((i) => line(i, i - 2))

const RAIL = five.map((i) => 32 + i * 13)
const PHONE_RAIL = five.map((i) => 14 + i * 5)

export const ROW = 104
export const PHONE_ROW = 132

/** Home: around the cover, then out into the rules between projects. With fewer than four rows the spare lines share the last rule. */
export const home = (top: number, rows: number) => draw((i, k) => {
  const [a, y] = [92 + i * 13, top + Math.min(i, rows) * ROW]
  return `M-2000 ${a} H620 C${900 + k * 12} ${a} ${850 + k * 20} ${330 + k * 30} ${640 + k * 22} ${300 - k * 34} S${120 - k * 26} ${170 + k * 46} ${150 + k * 30} ${430 + k * 24} S${560 + k * 34} ${690 - k * 30} ${500 - k * 26} ${470 + k * 20} S${200 + k * 30} ${350 - k * 26} ${130 - k * 16} ${600 + k * 30} S${250 + k * 10} ${y} 520 ${y} H4000`
})
export const phoneTangle = draw((i, k) =>
  `M0 ${14 + i * 7} H210 C${345 + k * 8} ${14 + i * 7} ${380 + k * 10} ${130 + k * 14} ${290 + k * 12} ${120 - k * 14} S${60 - k * 12} ${60 + k * 18} ${62 + k * 14} ${190 + k * 10} S${250 + k * 16} ${350 - k * 14} ${270 - k * 10} ${240 + k * 10} S${PHONE_RAIL[i]} ${150 - k * 12} ${PHONE_RAIL[i]} 370 V400`)
export const phoneFan = (rows: number) => draw((i) => {
  const [x, y] = [PHONE_RAIL[i], Math.min(4 - i, rows) * PHONE_ROW]
  return `M${x} 0 V${y + 1} C${x} ${y + 26} ${x + 10} ${y + 40} ${x + 34} ${y + 40} H2000`
})

/** Inner pages: around the icon (or a plain turn when there is none), then down the margin. */
export const hero = draw((i, k) => {
  const [a, b, x] = [92 + i * 13, 528 + i * 13, RAIL[i]]
  return `M-2000 ${a} H760 C${1180 + k * 12} ${a} ${1290 - k * 14} ${250 + k * 26} ${1160 + k * 18} ${370 + k * 22} S${770 + k * 24} ${560 + k * 16} ${800 + k * 24} ${340 + k * 26} S${1000 + k * 30} ${140 - k * 22} ${1170 + k * 18} ${260 + k * 22} S${1180 + k * 22} ${b} 900 ${b} H${x + 70} Q${x} ${b} ${x} ${b + 70} V651`
})
export const turn = draw((i) => {
  const [a, b, x] = [92 + i * 13, 508 - i * 13, RAIL[4 - i]]
  return `M-2000 ${a} H900 C${1320 - i * 13} ${a} ${1320 - i * 13} ${b} 900 ${b} H${x + 70} Q${x} ${b} ${x} ${b + 70} V579`
})
export const phoneTurn = draw((i) => `M2000 ${12 + i * 13} H${PHONE_RAIL[i] + 26} Q${PHONE_RAIL[i]} ${12 + i * 13} ${PHONE_RAIL[i]} ${38 + i * 13} V120`)

export const rail = RAIL.map((x) => `M${x} 0 V100`)
export const phoneRail = PHONE_RAIL.map((x) => `M${x} 0 V100`)
/** The margin lines turning into the footer staff: the outer one becomes the lowest. */
const join = (xs: number[], to: number) => draw((i) => {
  const y = 36.7 + (4 - i) * 13
  return `M${xs[i]} 0 V${y - 21} Q${xs[i]} ${y} ${xs[i] + 24 + (4 - i) * 5} ${y} H${to}`
})
export const footerJoin = join(RAIL, 142)
export const phoneFooterJoin = join(PHONE_RAIL, 92)

/** Design page: one wandering ribbon behind the pictures. */
const w = (y: number) => Math.round(y * 1.148 + 80)
export const ribbon = draw((i) => {
  const a = 92 + i * 13
  return `M-2000 ${a} H${860 + i * 6} C${1290 + i * 8} ${a} ${1330 - i * 12} ${w(640 + i * 30)} ${900 - i * 26} ${w(800 + i * 16)} S${-60 + i * 22} ${w(960 + i * 26)} ${60 + i * 20} ${w(1330 - i * 16)} S${1200 + i * 24} ${w(1500 + i * 30)} ${1235 - i * 17} ${w(1900 + i * 10)} S${700 - i * 30} ${w(2260 + i * 22)} ${330 - i * 24} ${w(2330 - i * 14)} S${-40 + i * 20} ${w(2400 + i * 12)} -20 ${w(2500 + i * 13)}`
})
