export function update(value, command) {
  if (Object.hasOwn(command, '$set'))
    return command.$set
  if (Object.hasOwn(command, '$apply'))
    return command.$apply(value)
  if (Object.hasOwn(command, '$push'))
    return [...value, ...command.$push]
  if (Object.hasOwn(command, '$merge'))
    return { ...value, ...command.$merge }

  const result = Array.isArray(value) ? value.slice() : { ...value }
  for (const key of Reflect.ownKeys(command)) {
    Object.defineProperty(result, key, {
      value: update(value[key], command[key]),
      writable: true,
      enumerable: true,
      configurable: true,
    })
  }
  return result
}
