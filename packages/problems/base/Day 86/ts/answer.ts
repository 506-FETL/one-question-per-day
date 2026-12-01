export function hexToRgba(input: string): string {
  if (!/^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(input))
    throw new TypeError('颜色格式无效')
  const digits = input.slice(1)
  const expanded = digits.length <= 4 ? [...digits].map(digit => digit.repeat(2)).join('') : digits
  const channels = (expanded.match(/../g) ?? []).map(pair => Number.parseInt(pair, 16))
  const [r, g, b, alpha = 255] = channels
  const opacity = Number((alpha / 255).toFixed(3))
  return `rgba(${[r, g, b, opacity].join(', ')})`
}
