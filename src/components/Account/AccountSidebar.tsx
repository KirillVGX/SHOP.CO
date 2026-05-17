import { motion } from 'framer-motion'
import { Heart, Home, LogOut, MapPin, Package, Shield, UserRound } from 'lucide-react'

export type AccountTab = 'overview' | 'profile' | 'orders' | 'wishlist' | 'addresses' | 'security'

const items = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'profile', label: 'Profile', icon: UserRound },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'security', label: 'Security', icon: Shield },
] as const

type AccountSidebarProps = {
  activeTab: AccountTab
  onChange: (tab: AccountTab) => void
  onLogout: () => void
  loading?: boolean
}

function AccountSidebar({ activeTab, onChange, onLogout, loading = false }: AccountSidebarProps) {
  return (
    <aside className="rounded-[24px] border border-[#e5e5e5] bg-white p-3">
      <nav className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={[
              'relative flex min-w-max items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition lg:min-w-0',
              activeTab === item.id ? 'bg-black text-white' : 'text-black/60 hover:bg-[#f0f0f0] hover:text-black',
            ].join(' ')}
          >
            <item.icon size={18} />
            {item.label}
            {activeTab === item.id && (
              <motion.span layoutId="account-active-tab" className="absolute inset-0 rounded-2xl ring-1 ring-black" />
            )}
          </button>
        ))}
        <button
          type="button"
          onClick={onLogout}
          disabled={loading}
          className="flex min-w-max items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium text-[#ff3333] transition hover:bg-[#ff3333]/10 disabled:opacity-60 lg:min-w-0"
        >
          <LogOut size={18} />
          Logout
        </button>
      </nav>
    </aside>
  )
}

export default AccountSidebar
