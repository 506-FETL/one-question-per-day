type JSONValue = null | boolean | number | string | JSONValue[] | { [key: string]: JSONValue }

export function parse(text: string): JSONValue {
  let index = 0
  const fail = (): never => {
    throw new SyntaxError(`JSON 格式错误，位置 ${index}`)
  }
  const skip = () => {
    while (index < text.length && /[\t\n\r ]/.test(text[index]))
      index++
  }

  function string(): string {
    index++
    let result = ''
    while (index < text.length) {
      const character = text[index++]
      if (character === '"')
        return result
      if (character === '\\') {
        const escape = text[index++]
        const simple = { '"': '"', '\\': '\\', '/': '/', 'b': '\b', 'f': '\f', 'n': '\n', 'r': '\r', 't': '\t' }
        if (escape === 'u') {
          const digits = text.slice(index, index + 4)
          if (!/^[0-9a-f]{4}$/i.test(digits))
            fail()
          result += String.fromCharCode(Number.parseInt(digits, 16))
          index += 4
        }
        else if (Object.hasOwn(simple, escape)) {
          result += simple[escape as keyof typeof simple]
        }
        else {
          fail()
        }
      }
      else {
        if (character.charCodeAt(0) < 32)
          fail()
        result += character
      }
    }
    return fail()
  }

  function collection(array: boolean): JSONValue {
    const result: JSONValue[] | Record<string, JSONValue> = array ? [] : {}
    const close = array ? ']' : '}'
    index++
    skip()
    if (text[index] !== close) {
      while (true) {
        if (array) {
          (result as JSONValue[]).push(read())
        }
        else {
          skip()
          if (text[index] !== '"')
            fail()
          const key = string()
          skip()
          if (text[index++] !== ':')
            fail()
          Object.defineProperty(result, key, {
            value: read(),
            enumerable: true,
            writable: true,
            configurable: true,
          })
        }
        skip()
        if (text[index] !== ',')
          break
        index++
      }
    }
    if (text[index++] !== close)
      fail()
    return result
  }

  function read(): JSONValue {
    skip()
    if (text[index] === '"')
      return string()
    if (text[index] === '[' || text[index] === '{')
      return collection(text[index] === '[')

    const token = /true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/y
    token.lastIndex = index
    const value = token.exec(text)?.[0]
    if (!value)
      fail()
    index = token.lastIndex
    if (value === 'true' || value === 'false')
      return value === 'true'
    return value === 'null' ? null : Number(value)
  }

  const result = read()
  skip()
  if (index !== text.length)
    fail()
  return result
}
