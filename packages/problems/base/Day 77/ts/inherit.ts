interface ConstructorLike {
  prototype: object
}

export function inherit(_child: ConstructorLike, _parent: ConstructorLike): void {
  throw new Error('待实现')
}
