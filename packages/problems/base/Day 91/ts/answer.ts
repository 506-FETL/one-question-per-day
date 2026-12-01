interface TreeNode<T> {
  value: T
  left: TreeNode<T> | null
  right: TreeNode<T> | null
}

export function reverseTree<T>(root: TreeNode<T> | null): TreeNode<T> | null {
  if (root) {
    const previousLeft = root.left
    root.left = reverseTree(root.right)
    root.right = reverseTree(previousLeft)
  }
  return root
}
