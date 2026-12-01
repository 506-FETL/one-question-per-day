interface StyleChain {
  css: (name: string, value: string) => StyleChain
}

export function $(element: HTMLElement): StyleChain {
  return {
    css(name, value) {
      element.style.setProperty(name, value)
      return this
    },
  }
}
