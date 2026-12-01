import { useState } from 'react'

export function formatPhoneNumber(value: string) {
  return value // TODO: 清理非数字字符并按长度添加分隔符。
}

export default function PhoneInput() {
  const [phone, setPhone] = useState('')
  return (
    <label>
      电话号码
      <input
        inputMode="numeric"
        type="tel"
        value={phone}
        onChange={event => setPhone(formatPhoneNumber(event.target.value))}
      />
    </label>
  )
}
