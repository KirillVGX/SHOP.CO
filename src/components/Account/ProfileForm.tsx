import type { User } from '@supabase/supabase-js'
import { useState } from 'react'

function ProfileForm({ user }: { user: User | null }) {
  const [fullName, setFullName] = useState(user?.user_metadata.full_name ?? '')
  const [phone, setPhone] = useState('')
  const [birthday, setBirthday] = useState('')
  const [gender, setGender] = useState('')
  const [message, setMessage] = useState('')

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        setMessage('Profile changes saved locally.')
      }}
      className="rounded-[24px] border border-[#e5e5e5] bg-white p-6"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Full name" value={fullName} onChange={setFullName} />
        <Field label="Email" value={user?.email ?? ''} readonly />
        <Field label="Phone" value={phone} onChange={setPhone} />
        <Field label="Birthday" value={birthday} onChange={setBirthday} type="date" />
        <label className="block md:col-span-2">
          <span className="text-sm font-medium text-black">Gender</span>
          <select value={gender} onChange={(event) => setGender(event.target.value)} className="mt-2 h-12 w-full rounded-xl bg-[#f0f0f0] px-4 outline-none">
            <option value="">Prefer not to say</option>
            <option>Female</option>
            <option>Male</option>
            <option>Non-binary</option>
          </select>
        </label>
      </div>
      {message && <p className="mt-4 text-sm text-[#01ab31]">{message}</p>}
      <button className="mt-6 h-12 rounded-full bg-black px-8 text-base font-medium text-white">Save changes</button>
    </form>
  )
}

type FieldProps = {
  label: string
  value: string
  onChange?: (value: string) => void
  type?: string
  readonly?: boolean
}

function Field({ label, value, onChange, type = 'text', readonly = false }: FieldProps) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-black">{label}</span>
      <input
        type={type}
        value={value}
        readOnly={readonly}
        onChange={(event) => onChange?.(event.target.value)}
        className="mt-2 h-12 w-full rounded-xl bg-[#f0f0f0] px-4 outline-none read-only:text-black/50"
      />
    </label>
  )
}

export default ProfileForm
