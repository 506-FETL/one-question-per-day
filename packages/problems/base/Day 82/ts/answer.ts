export function addDigits(left: string, right: string): string {
  let i = left.length - 1
  let j = right.length - 1
  let carry = 0
  const digits: number[] = []
  while (i >= 0 || j >= 0 || carry > 0) {
    const a = i >= 0 ? left.charCodeAt(i--) - 48 : 0
    const b = j >= 0 ? right.charCodeAt(j--) - 48 : 0
    const total = a + b + carry
    digits.push(total % 10)
    carry = Math.floor(total / 10)
  }
  return digits.reverse().join('').replace(/^0+(?=\d)/, '')
}
