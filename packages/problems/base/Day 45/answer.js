export function correspondingNode(firstRoot, secondRoot, target) {
  const path = []
  let cursor = target
  while (cursor !== firstRoot) {
    const parent = cursor?.parentElement
    if (!parent)
      return null
    path.unshift(Array.prototype.indexOf.call(parent.children, cursor))
    cursor = parent
  }
  return path.reduce((node, index) => node?.children[index] ?? null, secondRoot)
}
