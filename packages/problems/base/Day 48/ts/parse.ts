type JSONValue = null | boolean | number | string | JSONValue[] | { [key: string]: JSONValue }

export function parse(text: string): JSONValue {
  throw new Error('待实现')
}
