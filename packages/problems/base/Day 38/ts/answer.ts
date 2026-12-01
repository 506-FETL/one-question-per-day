type UpdateCommand = Record<PropertyKey, unknown>

export function update<T>(value: T, command: UpdateCommand): T {
  if (Object.hasOwn(command, '$set'))
    return command.$set as T
  if (Object.hasOwn(command, '$apply'))
    return (command.$apply as (value: T) => T)(value)
  if (Object.hasOwn(command, '$push'))
    return [...(value as unknown[]), ...(command.$push as unknown[])] as T
  if (Object.hasOwn(command, '$merge'))
    return { ...value, ...(command.$merge as object) }

  const result = Array.isArray(value) ? value.slice() : { ...value }
  for (const key of Reflect.ownKeys(command)) {
    Object.defineProperty(result, key, {
      value: update((value as Record<PropertyKey, unknown>)[key], command[key] as UpdateCommand),
      writable: true,
      enumerable: true,
      configurable: true,
    })
  }
  return result as T
}
