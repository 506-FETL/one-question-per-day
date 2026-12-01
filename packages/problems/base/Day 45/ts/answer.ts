export function correspondingNode(firstRoot: Element, secondRoot: Element, target: Element): Element | null {
  const path: number[] = []
  let cursor = target
  while (cursor !== firstRoot) {
    const parent: HTMLElement | null = cursor.parentElement
    if (!parent)
      return null
    path.unshift(Array.prototype.indexOf.call(parent.children, cursor))
    cursor = parent
  }
  return path.reduce<Element | null>((node, index) => node?.children[index] ?? null, secondRoot)
}
