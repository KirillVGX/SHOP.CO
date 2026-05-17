import { Mail } from 'lucide-react'
import { useState } from 'react'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const submitNewsletter = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

    if (!validEmail) {
      setError('Please enter a valid email address.')
      setMessage('')
      return
    }

    setError('')
    setMessage('Thanks for subscribing.')
    setEmail('')
  }

  return (
    <section
      className="mx-auto max-w-[1240px] rounded-[20px] bg-black px-6 py-8 text-white sm:px-10 lg:flex lg:min-h-[180px] lg:items-center lg:justify-between lg:px-16"
      aria-labelledby="newsletter-title"
    >
      <h2
        id="newsletter-title"
        className="max-w-[560px] text-[32px] font-black uppercase leading-[1.05] tracking-normal sm:text-[40px]"
      >
        Stay upto date about our latest offers
      </h2>

      <form onSubmit={submitNewsletter} className="mt-8 flex w-full max-w-[350px] flex-col gap-3 lg:mt-0" aria-label="Newsletter subscription">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <div className="flex h-12 items-center gap-3 rounded-full bg-white px-4 text-black/40">
          <Mail size={20} strokeWidth={2} aria-hidden="true" />
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email address"
            className="h-full min-w-0 flex-1 bg-transparent text-sm text-black outline-none placeholder:text-black/40"
          />
        </div>
        <button
          type="submit"
          className="h-12 rounded-full bg-white px-6 text-sm font-medium text-black transition hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
        >
          Subscribe to Newsletter
        </button>
        {error && <p className="text-sm text-red-300">{error}</p>}
        {message && <p className="text-sm text-green-300">{message}</p>}
      </form>
    </section>
  )
}

export default Newsletter
