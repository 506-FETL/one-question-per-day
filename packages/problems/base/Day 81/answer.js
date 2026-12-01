export function createInstance(initializer, ...args) {
  const prototype = initializer.prototype
  const hasPrototype = prototype !== null && (typeof prototype === 'object' || typeof prototype === 'function')
  const instance = Object.create(hasPrototype ? prototype : Object.prototype)
  const result = Reflect.apply(initializer, instance, args)
  if (result !== null && (typeof result === 'object' || typeof result === 'function'))
    return result
  return instance
}
