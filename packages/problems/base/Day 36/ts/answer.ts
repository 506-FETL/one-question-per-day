export function firstBad(isBad: (version: number) => boolean): (n: number) => number {
  return function (n: number) {
    let low = 1
    let high = n + 1
    while (low < high) {
      const middle = low + Math.floor((high - low) / 2)
      if (isBad(middle))
        high = middle
      else
        low = middle + 1
    }
    return low <= n ? low : -1
  }
}
