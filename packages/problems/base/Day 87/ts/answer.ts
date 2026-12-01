export function camelCase(text: string): string {
  return text.replace(/(?<=[a-z\d])_([a-z])/g, (_, next: string) => next.toUpperCase())
}
