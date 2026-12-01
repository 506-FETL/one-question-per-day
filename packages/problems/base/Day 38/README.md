# 用命令描述不可变更新

## 题目描述

界面状态需要提供历史快照。若原地修改嵌套数组，旧快照也会变化，导致无法比较新旧状态。

实现 update(value, command)。支持 $set、$apply、$push、$merge 和嵌套字段更新。只复制被修改路径上的容器，保留未修改值的引用。

## 要求

1. 支持有独立命令的分支，也支持沿字符串键和 Symbol 键递归更新。
2. $push 与 $merge 分别作用于数组和对象，$apply 返回更新后的值。
3. 返回值复用未修改分支，原对象保持原值。

## 函数签名

```ts
type UpdateCommand = Record<PropertyKey, unknown>

export function update<T>(value: T, command: UpdateCommand): T {
  // 在这里完成实现
}
```

## 示例

```js
const state = { queue: [1], meta: { owner: '小明' } }
const next = update(state, { queue: { $push: [2] } })

next.queue // [1, 2]
state.queue // [1]
next.meta === state.meta // true
```

## 提示

先识别当前层直接命令。递归到字段更新时，仅复制当前容器，再把更新后的字段写回。

## 进阶

增加就地删除命令或数组 splice 命令，保持未涉及分支的引用不变。

## 文件说明

- JavaScript 练习填写 `update.js`，运行 `update.spec.js`。
- TypeScript 练习填写 `ts/update.ts`，运行 `ts/update.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
