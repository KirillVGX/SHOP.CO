import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ChevronDown, Menu, Search, ShoppingCart, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../../contexts/useAuth'
import { getStoredCartItems } from '../../data/cartItems'
import { getCartItems } from '../../services/cartService'
import TopBanner from './TopBanner'

const navLinks = [
  { label: 'Shop', to: '/category/casual' },
  { label: 'On Sale', to: '/category/sale' },
  { label: 'New Arrivals', to: '/category/new-arrivals' },
  { label: 'Brands', to: '/brands' },
]

const shopLinks = [
  { label: 'Casual', to: '/category/casual' },
  { label: 'Formal', to: '/category/formal' },
  { label: 'Party', to: '/category/party' },
  { label: 'Gym', to: '/category/gym' },
  { label: 'T-shirts', to: '/category/t-shirts' },
  { label: 'Jeans', to: '/category/jeans' },
  { label: 'Hoodies', to: '/category/hoodies' },
]

function Header() {
  const { scrollY } = useScroll()
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [mobileShopOpen, setMobileShopOpen] = useState(false)
  const [searchValue, setSearchValue] = useState(() =>
    location.pathname === '/category/search' ? searchParams.get('q') ?? '' : '',
  )
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const loadCartCount = async () => {
      try {
        const items = user ? await getCartItems(user) : getStoredCartItems()
        setCartCount(items.reduce((sum, item) => sum + item.quantity, 0))
      } catch {
        setCartCount(0)
      }
    }

    void loadCartCount()
  }, [user, location.pathname])

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 8)
  })

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const query = searchValue.trim()
    if (!query) return

    navigate(`/category/search?q=${encodeURIComponent(query)}`)
    setMobileMenuOpen(false)
    setMobileSearchOpen(false)
  }

  const clearSearch = () => {
    setSearchValue('')
    if (location.pathname === '/category/search') {
      navigate('/category/search')
    }
  }

  return (
    <header
      className={[
        'sticky top-0 z-50 text-black transition-all duration-300',
        isScrolled
          ? 'bg-white/85 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl'
          : 'bg-white shadow-none',
      ].join(' ')}
    >
      <TopBanner />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.08 }}
        className="mx-auto flex h-20 max-w-[1240px] items-center gap-4 px-4 sm:px-6 md:h-[86px] md:gap-6 lg:px-0"
      >
        <button
          type="button"
          aria-label="Open navigation menu"
          onClick={() => setMobileMenuOpen((value) => !value)}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full transition hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-black/20 md:hidden"
        >
          {mobileMenuOpen ? <X size={24} strokeWidth={2.2} /> : <Menu size={24} strokeWidth={2.2} />}
        </button>

        <Link
          to="/"
          className="font-integral shrink-0 text-[25px] font-black uppercase leading-none tracking-normal sm:text-[32px]"
          aria-label="SHOP.CO home"
          onClick={() => setMobileMenuOpen(false)}
        >
          SHOP.CO
        </Link>

        <nav className="hidden items-center gap-5 text-base text-black lg:flex xl:gap-6" aria-label="Primary navigation">
          {navLinks.map((link) => (
            link.label === 'Shop' ? (
              <div key={link.label} className="group relative">
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    [
                      'flex items-center gap-1 whitespace-nowrap py-8 transition hover:text-black/60',
                      isActive ? 'font-medium text-black' : '',
                    ].join(' ')
                  }
                >
                  <span>{link.label}</span>
                  <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
                </NavLink>
                <div className="invisible absolute left-0 top-[calc(100%-8px)] z-[79] h-4 w-52 group-hover:visible" />
                <motion.div
                  initial={false}
                  className="invisible absolute left-0 top-[calc(100%+2px)] z-[80] w-52 translate-y-1 rounded-2xl border border-black/10 bg-white p-2 opacity-0 shadow-xl shadow-black/10 transition duration-200 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                >
                  {shopLinks.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className="block rounded-xl px-4 py-3 text-sm text-black transition hover:bg-[#f0f0f0]"
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </motion.div>
              </div>
            ) : (
              <NavLink
                key={link.label}
                to={link.to}
                className={({ isActive }) =>
                  [
                    'flex items-center gap-1 whitespace-nowrap transition hover:text-black/60',
                    isActive ? 'font-medium text-black' : '',
                  ].join(' ')
                }
              >
                <span>{link.label}</span>
              </NavLink>
            )
          ))}
        </nav>

        <form
          onSubmit={submitSearch}
          className="ml-auto hidden h-12 min-w-0 flex-1 items-center gap-3 rounded-full bg-[#f0f0f0] px-4 text-black/40 sm:flex lg:ml-4"
        >
          <label htmlFor="site-search" className="sr-only">
            Search for products
          </label>
          <Search size={22} strokeWidth={2} aria-hidden="true" />
          <input
            id="site-search"
            type="search"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Search for products..."
            className="h-full min-w-0 flex-1 bg-transparent text-base text-black outline-none placeholder:text-black/40"
          />
          {searchValue && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={clearSearch}
              className="grid h-7 w-7 place-items-center rounded-full transition hover:bg-black/5"
            >
              <X size={16} />
            </button>
          )}
        </form>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:ml-0">
          <button
            type="button"
            aria-label="Search"
            onClick={() => setMobileSearchOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-black/20 sm:hidden"
          >
            <Search size={22} strokeWidth={2.2} />
          </button>
          <Link
            to="/cart"
            aria-label="Cart"
            className="relative grid h-10 w-10 place-items-center rounded-full opacity-90 transition duration-200 hover:scale-108 hover:bg-black/5 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-black/20"
            onClick={() => setMobileMenuOpen(false)}
          >
            <ShoppingCart size={22} strokeWidth={2.2} />
            {cartCount > 0 && (
              <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-black px-1 text-[10px] font-bold leading-none text-white">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </Link>
          <Link
            to={user ? '/account' : '/login'}
            aria-label="Account"
            className="grid h-10 w-10 place-items-center rounded-full opacity-90 transition duration-200 hover:scale-106 hover:bg-black/5 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-black/20"
            onClick={() => setMobileMenuOpen(false)}
          >
            <img src="/profile.svg" alt="" className="h-6 w-6" aria-hidden="true" />
          </Link>
        </div>
      </motion.div>

      {mobileSearchOpen && (
        <form onSubmit={submitSearch} className="border-t border-black/10 bg-white px-4 py-3 sm:hidden">
          <label htmlFor="mobile-site-search" className="sr-only">
            Search for products
          </label>
          <div className="flex h-12 items-center gap-3 rounded-full bg-[#f0f0f0] px-4 text-black/40">
            <Search size={20} aria-hidden="true" />
            <input
              id="mobile-site-search"
              type="search"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search for products..."
              className="h-full min-w-0 flex-1 bg-transparent text-base text-black outline-none placeholder:text-black/40"
            />
            {searchValue && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={clearSearch}
                className="grid h-7 w-7 place-items-center rounded-full"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </form>
      )}

      {mobileMenuOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="border-t border-black/10 bg-white px-4 py-4 shadow-lg md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-[1240px] flex-col gap-2">
            {navLinks.map((link) => (
              link.label === 'Shop' ? (
                <div key={link.label}>
                  <button
                    type="button"
                    onClick={() => setMobileShopOpen((value) => !value)}
                    className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-base text-black transition hover:bg-black/5"
                  >
                    Shop
                    <ChevronDown className={mobileShopOpen ? 'rotate-180 transition' : 'transition'} size={16} />
                  </button>
                  {mobileShopOpen && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden pl-4">
                      {shopLinks.map((item) => (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          onClick={() => {
                            setMobileMenuOpen(false)
                            setMobileShopOpen(false)
                          }}
                          className="block rounded-xl px-4 py-2.5 text-sm text-black/70 hover:bg-black/5 hover:text-black"
                        >
                          {item.label}
                        </NavLink>
                      ))}
                    </motion.div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    [
                      'rounded-xl px-4 py-3 text-base transition hover:bg-black/5',
                      isActive ? 'bg-black text-white hover:bg-black' : 'text-black',
                    ].join(' ')
                  }
                >
                  {link.label}
                </NavLink>
              )
            ))}
          </div>
        </motion.nav>
      )}
    </header>
  )
}

export default Header
