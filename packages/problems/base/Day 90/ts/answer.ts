export function fibonacci(n: number): number {
  let previous = 0
  let next = 1
  for (let index = 0; index < n; index++) {
    const sum = previous + next
    previous = next
    next = sum
  }
  return previous
}
