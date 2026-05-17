import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/useAuth'
import { fadeUp } from '../../lib/animations'

function LoginPage() {
  const { login, error, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [localError, setLocalError] = useState('')

  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? '/account'

  const submitLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLocalError('')

    try {
      await login(email, password)
      navigate(from, { replace: true })
    } catch (authError) {
      setLocalError(authError instanceof Error ? authError.message : 'Unable to login.')
    }
  }

  return (
    <AuthShell title="Login" subtitle="Access your SHOP.CO account and synced cart.">
      <motion.form variants={fadeUp} initial="hidden" animate="visible" onSubmit={submitLogin} className="space-y-4">
        <Input label="Email" type="email" value={email} onChange={setEmail} />
        <Input label="Password" type="password" value={password} onChange={setPassword} />
        {(localError || error) && <p className="text-sm text-[#ff3333]">{localError || error}</p>}
        <button disabled={loading} className="h-12 w-full rounded-full bg-black text-base font-medium text-white disabled:opacity-60">
          {loading ? 'Signing in...' : 'Login'}
        </button>
        <p className="text-center text-sm text-black/60">
          No account? <Link to="/register" className="font-medium text-black underline">Register</Link>
        </p>
      </motion.form>
    </AuthShell>
  )
}

function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <main className="bg-white">
      <section className="mx-auto max-w-md px-4 py-16 sm:px-6">
        <h1 className="text-center text-4xl font-black uppercase text-black">{title}</h1>
        <p className="mt-3 text-center text-black/60">{subtitle}</p>
        <div className="mt-8 rounded-[20px] border border-black/10 p-6">{children}</div>
      </section>
    </main>
  )
}

function Input({ label, type, value, onChange }: { label: string; type: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-black">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required
        className="mt-2 h-12 w-full rounded-xl bg-[#f0f0f0] px-4 text-black outline-none focus:ring-2 focus:ring-black/20"
      />
    </label>
  )
}

export default LoginPage
export { AuthShell, Input }
