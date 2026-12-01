type UpdateCommand = Record<PropertyKey, unknown>

export function update<T>(value: T, command: UpdateCommand): T {
  throw new Error('待实现')
}
