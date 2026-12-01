export function getTreeHeight(root: Element | null): number {
  let layer = root ? [root] : []
  let height = 0
  while (layer.length) {
    height++
    layer = layer.flatMap(node => Array.from(node.children))
  }
  return height
}
