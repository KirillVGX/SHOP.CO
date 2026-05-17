import { motion } from 'framer-motion'
import type { User } from '@supabase/supabase-js'
import { accountStats } from '../../data/accountMock'
import { fadeUp, staggerContainer } from '../../lib/animations'

type AccountOverviewProps = {
  user: User | null
  onEditProfile: () => void
}

function AccountOverview({ user, onEditProfile }: AccountOverviewProps) {
  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {accountStats.map((stat) => (
          <motion.article key={stat.label} variants={fadeUp} className="rounded-[20px] border border-[#e5e5e5] bg-white p-5">
            <p className="text-sm text-black/50">{stat.label}</p>
            <p className="mt-3 text-3xl font-black text-black">{stat.value}</p>
          </motion.article>
        ))}
      </div>

      <motion.section variants={fadeUp} className="mt-6 rounded-[24px] bg-[#f0f0f0] p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-black/50">Account status</p>
            <h2 className="mt-2 text-2xl font-bold text-black">{user?.email}</h2>
            <p className="mt-2 text-sm font-medium text-[#01ab31]">Verified</p>
          </div>
          <button
            type="button"
            onClick={onEditProfile}
            className="h-12 rounded-full bg-black px-6 text-sm font-medium text-white transition hover:bg-black/85"
          >
            Edit Profile
          </button>
        </div>
      </motion.section>
    </motion.div>
  )
}

export default AccountOverview
