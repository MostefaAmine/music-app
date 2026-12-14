import { Disc3, User } from 'lucide-react'

export default function Navbar({ onNavigate }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-[#050507]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8">
        {/* Left: VINYL wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            onNavigate?.('hero')
          }}
          className="group flex items-center gap-2.5 focus-visible:outline-none"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-[#1DB954] transition-colors group-hover:border-[#1DB954]/50">
            <Disc3 className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold tracking-[0.22em] text-zinc-100">
            VINYL
          </span>
        </a>

        {/* Center/Right: Minimal Navigation */}
        <nav
          aria-label="Primary"
          className="flex items-center gap-6 sm:gap-8"
        >
          <a
            href="#collection"
            onClick={(e) => {
              e.preventDefault()
              onNavigate?.('collection')
            }}
            className="text-xs font-medium tracking-wider text-zinc-400 uppercase transition-colors hover:text-zinc-100"
          >
            Collection
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              onNavigate?.('about')
            }}
            className="text-xs font-medium tracking-wider text-zinc-400 uppercase transition-colors hover:text-zinc-100"
          >
            About
          </a>
        </nav>

        {/* Far Right: Minimal profile icon */}
        <button
          type="button"
          onClick={() => onNavigate?.('about')}
          aria-label="Exhibition info"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/[0.18] hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
        >
          <User className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
