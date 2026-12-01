# 用 DOM 节点作为数据键

## 题目描述

页面需要为多个元素保存测量结果。元素离开页面后，缓存不应该成为它唯一持久引用的来源。

实现 NodeStore 的 set、get 和 has。以节点对象的身份区分键，存储数据不应延长已移除且没有其他引用的节点寿命。

## 要求

1. 同一节点再次 set 时更新已有值。不同节点的内容相同也不能共用键。
2. 未添加的节点 get 返回 undefined。
3. 存入 undefined 后，has 仍应返回 true。

## 函数签名

```ts
export class NodeStore<T> {
  set(_node: Node, _value: T): void {
    // 在这里完成实现
  }

  get(_node: Node): T | undefined {
    // 在这里完成实现
  }

  has(_node: Node): boolean {
    // 在这里完成实现
  }
}
```

## 示例

```js
const first = document.createElement('p')
const second = document.createElement('p')
const store = new NodeStore()

store.set(first, undefined)
store.has(first) // true
store.has(second) // false
```

## 提示

不要用 HTML 内容或 id 推断节点身份。用支持弱引用键的数据结构保存节点对应的值。

## 进阶

讨论为什么弱引用映射不提供遍历接口，以及如何避免让调试辅助表意外保留强引用。

## 文件说明

- JavaScript 练习填写 `NodeStore.js`，运行 `NodeStore.spec.js`。
- TypeScript 练习填写 `ts/NodeStore.ts`，运行 `ts/NodeStore.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
