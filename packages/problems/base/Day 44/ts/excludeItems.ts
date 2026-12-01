interface Exclusion<T> {
  k: keyof T
  v: T[keyof T]
}

export function excludeItems<T extends object>(items: readonly T[], excludes: readonly Exclusion<T>[]): T[] {
  void items
  void excludes
  throw new Error('待实现')
}
