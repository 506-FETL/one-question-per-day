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
declare function update<T>(value: T, command: UpdateCommand): T
```

## 示例

```js
const state = { queue: [1], meta: { owner: '小明' } }
const next = update(state, { queue: { $push: [2] } })

next.queue // [1, 2]
state.queue // [1]
next.meta === state.meta // true
```

### 哪些对象需要重新创建

队列新增 2 会改变根对象与 queue 分支，旧数组仍是 [1]，新数组为 [1, 2]。meta 这一路没有命令，两个根对象仍引用同一份 meta。

## 边界自测

分别试一次 $set 写入 false、$merge 覆盖一个字段、$apply 将数字翻倍。判断命令是否存在时若依赖值的真假，$set: false 会被漏掉。

## 提示

先识别当前层直接命令。递归到字段更新时，仅复制当前容器，再把更新后的字段写回。

## 进阶

增加就地删除命令或数组 splice 命令，保持未涉及分支的引用不变。

## 动手练习

在本题目录填写 `update.js`，或在 `ts/update.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 38/update.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 38/ts/update.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
