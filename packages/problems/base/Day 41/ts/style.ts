interface StyleChain {
  css: (name: string, value: string) => StyleChain
}

export function $(element: HTMLElement): StyleChain {
  throw new Error('待实现')
}
