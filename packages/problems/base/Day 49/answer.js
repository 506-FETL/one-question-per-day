export function sum(total = 0) {
  const next = value => sum(total + value)
  next[Symbol.toPrimitive] = () => total
  return next
}
