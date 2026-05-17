import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AccountOverview from '../../components/Account/AccountOverview'
import AccountSidebar, { type AccountTab } from '../../components/Account/AccountSidebar'
import AddressesTab from '../../components/Account/AddressesTab'
import OrdersList from '../../components/Account/OrdersList'
import ProfileForm from '../../components/Account/ProfileForm'
import SecurityTab from '../../components/Account/SecurityTab'
import WishlistTab from '../../components/Account/WishlistTab'
import { useAuth } from '../../contexts/useAuth'
import { fadeUp } from '../../lib/animations'

function AccountPage() {
  const { user, logout, loading, error } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<AccountTab>('overview')

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <main className="bg-white">
      <section className="mx-auto max-w-[1240px] px-4 py-14 pb-24 sm:px-6 sm:pb-28 lg:px-0">
        <motion.div variants={fadeUp} initial="hidden" animate="visible">
          <h1 className="text-[40px] font-black uppercase leading-none text-black sm:text-5xl">My Account</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-black/60">
            Manage your profile, orders, saved items and preferences.
          </p>
        </motion.div>

        {error && <p className="mt-5 rounded-xl bg-[#ff3333]/10 p-4 text-sm text-[#ff3333]">{error}</p>}

        <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
          <AccountSidebar activeTab={activeTab} onChange={setActiveTab} onLogout={handleLogout} loading={loading} />

          <section className="min-w-0 rounded-[28px] bg-[#f7f7f7] p-4 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
              >
                {activeTab === 'overview' && <AccountOverview user={user} onEditProfile={() => setActiveTab('profile')} />}
                {activeTab === 'profile' && <ProfileForm user={user} />}
                {activeTab === 'orders' && <OrdersList />}
                {activeTab === 'wishlist' && <WishlistTab />}
                {activeTab === 'addresses' && <AddressesTab />}
                {activeTab === 'security' && <SecurityTab user={user} />}
              </motion.div>
            </AnimatePresence>
          </section>
        </div>
      </section>
    </main>
  )
}

export default AccountPage
