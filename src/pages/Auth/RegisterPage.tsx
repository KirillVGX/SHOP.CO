import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/useAuth'
import { fadeUp } from '../../lib/animations'
import { AuthShell, Input } from './LoginPage'

function RegisterPage() {
  const { register, error, loading } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [localError, setLocalError] = useState('')

  const submitRegister = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLocalError('')

    try {
      await register(email, password)
      navigate('/account')
    } catch (authError) {
      setLocalError(authError instanceof Error ? authError.message : 'Unable to register.')
    }
  }

  return (
    <AuthShell title="Register" subtitle="Create an account to sync your cart and profile.">
      <motion.form variants={fadeUp} initial="hidden" animate="visible" onSubmit={submitRegister} className="space-y-4">
        <Input label="Email" type="email" value={email} onChange={setEmail} />
        <Input label="Password" type="password" value={password} onChange={setPassword} />
        {(localError || error) && <p className="text-sm text-[#ff3333]">{localError || error}</p>}
        <button disabled={loading} className="h-12 w-full rounded-full bg-black text-base font-medium text-white disabled:opacity-60">
          {loading ? 'Creating account...' : 'Register'}
        </button>
        <p className="text-center text-sm text-black/60">
          Already have an account? <Link to="/login" className="font-medium text-black underline">Login</Link>
        </p>
      </motion.form>
    </AuthShell>
  )
}

export default RegisterPage
