export function camelCase(text) {
  return text.replace(/(?<=[a-z\d])_([a-z])/g, (_, next) => next.toUpperCase())
}
