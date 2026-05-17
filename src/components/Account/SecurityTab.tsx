import type { User } from '@supabase/supabase-js'

function SecurityTab({ user }: { user: User | null }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <article className="rounded-[20px] border border-[#e5e5e5] bg-white p-6">
        <h3 className="text-xl font-bold text-black">Change password</h3>
        <p className="mt-2 text-sm leading-6 text-black/60">Send a password reset link to your account email.</p>
        <button className="mt-5 h-11 rounded-full bg-black px-5 text-sm font-medium text-white">Password reset</button>
      </article>
      <article className="rounded-[20px] border border-[#e5e5e5] bg-white p-6">
        <h3 className="text-xl font-bold text-black">Account email</h3>
        <p className="mt-2 text-sm leading-6 text-black/60">{user?.email}</p>
        <button className="mt-5 h-11 rounded-full border border-black/10 px-5 text-sm font-medium hover:bg-black hover:text-white">
          Sign out from all devices
        </button>
      </article>
    </div>
  )
}

export default SecurityTab
