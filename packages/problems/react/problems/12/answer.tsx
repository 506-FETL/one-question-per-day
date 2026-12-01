import { useState } from 'react'

export function formatPhoneNumber(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 10)
  if (digits.length <= 3)
    return digits
  const last = digits.length > 6 ? `-${digits.slice(6)}` : ''
  return `(${digits.slice(0, 3)})${digits.slice(3, 6)}${last}`
}

export default function PhoneInput() {
  const [phone, setPhone] = useState('')
  return (
    <label className="exercise-demo exercise-phone">
      电话号码
      <input
        inputMode="numeric"
        type="tel"
        placeholder="(416)728-9031"
        value={phone}
        onChange={event => setPhone(formatPhoneNumber(event.target.value))}
      />
    </label>
  )
}
