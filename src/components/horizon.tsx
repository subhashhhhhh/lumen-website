// The icon's horizon as a full-width divider: its two lines of hills, with the sun coming up
// behind them. Flat shapes; the hills stretch with the page, the sun stays round.
export function Horizon() {
  return (
    <div className="horizon" aria-hidden="true">
      <span className="horizon__sun" />
      <svg viewBox="0 0 1000 64" preserveAspectRatio="none">
        <path d="M0,36 C167,12 296,12 463,30 C611,45 778,30 1000,8 V64 H0 Z" fill="#3d3aa8" />
        <path d="M0,54 C204,30 407,37 556,47 C704,57 852,51 1000,36 V64 H0 Z" fill="#24256a" />
      </svg>
    </div>
  )
}
