type Initializer<A extends unknown[]> = ((this: object, ...args: A) => unknown) & { prototype: unknown }

export function createInstance<A extends unknown[]>(_initializer: Initializer<A>, ..._args: A): object {
  throw new Error('待实现')
}
