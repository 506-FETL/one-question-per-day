export function subtractDigits(larger: string, smaller: string): string {
  let i = larger.length - 1
  let j = smaller.length - 1
  let borrow = 0
  const result: number[] = []
  while (i >= 0) {
    const subtracted = j >= 0 ? smaller.charCodeAt(j--) - 48 : 0
    let digit = larger.charCodeAt(i--) - 48 - borrow - subtracted
    borrow = digit < 0 ? 1 : 0
    if (borrow)
      digit += 10
    result.push(digit)
  }
  if (borrow)
    throw new RangeError('被减数不能小于减数')
  return result.reverse().join('').replace(/^0+(?=\d)/, '')
}
