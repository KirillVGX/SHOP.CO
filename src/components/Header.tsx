const navItems = ['Home', 'Shop', 'About', 'Contact']

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[100px] lg:px-[54px]">
        <a href="/" className="flex items-center gap-2 text-[#000000]">
          <span className="grid h-8 w-8 place-items-center rounded-sm bg-[#b88e2f] text-lg font-black text-white">
            F
          </span>
          <span className="text-2xl font-bold tracking-normal sm:text-[34px]">
            Furniro
          </span>
        </a>

        <nav className="hidden items-center gap-[75px] text-base font-medium text-[#000000] lg:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-[#b88e2f]">
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-[#000000] sm:gap-6 lg:gap-8">
          <button type="button" aria-label="Account" className="transition hover:text-[#b88e2f]">
            <UserIcon />
          </button>
          <button type="button" aria-label="Search" className="transition hover:text-[#b88e2f]">
            <SearchIcon />
          </button>
          <button type="button" aria-label="Wishlist" className="hidden transition hover:text-[#b88e2f] sm:block">
            <HeartIcon />
          </button>
          <button type="button" aria-label="Cart" className="transition hover:text-[#b88e2f]">
            <CartIcon />
          </button>
        </div>
      </div>
    </header>
  )
}

function UserIcon() {
  return (
    <svg className="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 21a8 8 0 0 0-16 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg className="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.4 5.6a5.1 5.1 0 0 0-7.2 0L12 6.8l-1.2-1.2a5.1 5.1 0 1 0-7.2 7.2L12 21l8.4-8.2a5.1 5.1 0 0 0 0-7.2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg className="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6.5 8h13l-1.2 11H7.7L6.5 8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 8a3 3 0 0 1 6 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}
