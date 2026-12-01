export function spyOn(target, key) {
  const method = Reflect.get(target, key)
  if (typeof method !== 'function')
    throw new TypeError('目标属性必须是方法')
  const descriptor = Object.getOwnPropertyDescriptor(target, key)
  const calls = []
  function wrapped(...args) {
    calls.push(args)
    return Reflect.apply(method, this, args)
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
