export function $(element) {
  return {
    css(name, value) {
      element.style.setProperty(name, value)
      return this
    },
  }
}
