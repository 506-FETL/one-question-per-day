interface Chain {
  (value: number): Chain
  [Symbol.toPrimitive]: () => number
}

export function sum(total = 0): Chain {
  return Object.assign((value: number) => sum(total + value), {
    [Symbol.toPrimitive]: () => total,
  })
}
