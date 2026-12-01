export function domTags(root) {
  const tags = new Set()
  const stack = root ? [root] : []
  while (stack.length) {
    const node = stack.pop()
    if (!node)
      break
    tags.add(node.tagName.toLowerCase())
    for (let index = node.children.length - 1; index >= 0; index--)
      stack.push(node.children[index])
  }
  return Array.from(tags)
}
