type Initializer<A extends unknown[]> = ((this: object, ...args: A) => unknown) & { prototype: unknown }

export function createInstance<A extends unknown[]>(initializer: Initializer<A>, ...args: A): object {
  const prototype = initializer.prototype
  const hasPrototype = prototype !== null && (typeof prototype === 'object' || typeof prototype === 'function')
  const instance: object = Object.create(hasPrototype ? prototype : Object.prototype)
  const result: unknown = Reflect.apply(initializer, instance, args)
  if (result !== null && (typeof result === 'object' || typeof result === 'function'))
    return result
  return instance
}
