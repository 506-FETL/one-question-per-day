interface ConstructorLike {
  prototype: object
}

export function inherit(child: ConstructorLike, parent: ConstructorLike): void {
  Object.setPrototypeOf(child, parent)
  Object.setPrototypeOf(child.prototype, parent.prototype)
}
