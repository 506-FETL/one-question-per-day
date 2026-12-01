interface Chain {
  (value: number): Chain
  [Symbol.toPrimitive]: () => number
}

export function sum(total = 0): Chain {
  throw new Error('待实现')
}
