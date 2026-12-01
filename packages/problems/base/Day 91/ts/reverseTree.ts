interface TreeNode<T> {
  value: T
  left: TreeNode<T> | null
  right: TreeNode<T> | null
}

export function reverseTree<T>(_root: TreeNode<T> | null): TreeNode<T> | null {
  throw new Error('待实现')
}
