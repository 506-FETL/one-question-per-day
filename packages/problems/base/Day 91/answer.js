export function reverseTree(root) {
  if (root) {
    const previousLeft = root.left
    root.left = reverseTree(root.right)
    root.right = reverseTree(previousLeft)
  }
  return root
}
