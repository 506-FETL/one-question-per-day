interface Spy {
  calls: unknown[][]
  restore: () => void
}

export function spyOn<T extends object>(target: T, key: keyof T): Spy {
  const method: unknown = Reflect.get(target, key)
  if (typeof method !== 'function')
    throw new TypeError('目标属性必须是方法')

  const descriptor = Object.getOwnPropertyDescriptor(target, key)
  const calls: unknown[][] = []
  function wrapped(this: unknown, ...args: unknown[]) {
    calls.push(args)
    return Reflect.apply(method as (...values: unknown[]) => unknown, this, args)
  }

  if (descriptor && 'value' in descriptor)
    Object.defineProperty(target, key, { ...descriptor, value: wrapped })
  else
    Object.defineProperty(target, key, { value: wrapped, configurable: true, writable: true })

  return {
    calls,
    restore() {
      if (Reflect.get(target, key) !== wrapped)
        return
      if (descriptor)
        Object.defineProperty(target, key, descriptor)
      else
        Reflect.deleteProperty(target, key)
    },
  }
}
