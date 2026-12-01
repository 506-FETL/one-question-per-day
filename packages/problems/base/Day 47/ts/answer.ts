const shortcuts = new Map([
  ['\b', '\\b'],
  ['\t', '\\t'],
  ['\n', '\\n'],
  ['\f', '\\f'],
  ['\r', '\\r'],
])

export function stringify(value: unknown): string | undefined {
  const visiting = new Set<object>()

  function quote(text: string) {
    const escaped = Array.from(text, (character) => {
      if (character === '"' || character === '\\')
        return `\\${character}`
      const shortcut = shortcuts.get(character)
      if (shortcut)
        return shortcut
      const code = character.charCodeAt(0)
      return code < 32 || (character.length === 1 && code >= 0xD800 && code <= 0xDFFF)
        ? `\\u${code.toString(16).padStart(4, '0')}`
        : character
    })
    return `"${escaped.join('')}"`
  }

  function encode(raw: unknown, key: string): string | undefined {
    const possible = raw as { toJSON?: (key: string) => unknown } | null | undefined
    const current = typeof possible?.toJSON === 'function' ? possible.toJSON(key) : raw
    if (current === null)
      return 'null'

    switch (typeof current) {
      case 'string': return quote(current)
      case 'number': return Number.isFinite(current) ? String(current) : 'null'
      case 'boolean': return String(current)
      case 'undefined':
      case 'function':
      case 'symbol': return undefined
      case 'bigint': throw new TypeError('不能序列化 bigint')
    }

    if (visiting.has(current))
      throw new TypeError('循环引用')
    visiting.add(current)

    const entries = []
    const array = Array.isArray(current)
    if (array) {
      for (let index = 0; index < current.length; index++)
        entries.push(encode(current[index], String(index)) ?? 'null')
    }
    else {
      for (const property of Object.keys(current)) {
        const encoded = encode((current as Record<string, unknown>)[property], property)
        if (encoded !== undefined)
          entries.push(`${quote(property)}:${encoded}`)
      }
    }

    visiting.delete(current)
    return array ? `[${entries.join(',')}]` : `{${entries.join(',')}}`
  }

  return encode(value, '')
}
