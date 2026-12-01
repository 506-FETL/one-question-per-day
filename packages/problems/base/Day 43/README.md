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
declare class NodeStore<T> {
  set(node: Node, value: T): void
  get(node: Node): T | undefined
  has(node: Node): boolean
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

### 两个相同标签为什么能作不同的键

两个独立创建的 p 元素即使文字相同，仍是两个节点。给第一个存 undefined 后，get 的结果与缺失时一样；has 才能区分这两种状态。

## 边界自测

把第二个节点赋给一个别名，通过别名 set，再用原变量 get，应读到刚写的值。克隆出来的节点则有新的身份，不会继承存储。

## 提示

不要用 HTML 内容或 id 推断节点身份。用支持弱引用键的数据结构保存节点对应的值。

## 进阶

讨论为什么弱引用映射不提供遍历接口，以及如何避免让调试辅助表意外保留强引用。

## 动手练习

在本题目录填写 `NodeStore.js`，或在 `ts/NodeStore.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 43/NodeStore.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 43/ts/NodeStore.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
