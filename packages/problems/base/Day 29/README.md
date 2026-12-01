# 按指定层数展开嵌套数组

## 题目描述

接口可能同时返回单个标签和成组标签。只有在指定层级内展开这些组合，才能在保留分组信息的同时进行合并。

实现 flat(array, depth)。默认展开一层，负数深度按 0 处理，支持 Infinity，并跳过实际访问层里的空槽。

## 要求

1. 返回新的数组，不修改输入数组。
2. 深度为 0 时保留子数组的层级。Infinity 展开所有有限层级。
3. 被访问层中的空槽跳过，未展开子数组仍保持原样。

## 函数签名

```ts
type Nested<T> = T | Nested<T>[]
declare function flat<T>(array: Nested<T>[], depth?: number): Nested<T>[]
```

## 示例

```js
const values = [1, [2, [3]], , 4]

flat(values) // [1, 2, [3], 4]
flat(values, Infinity) // [1, 2, 3, 4]
flat(values, 0) // [1, [2, [3]], 4]
```

### 空槽与显式的 undefined

在 [1, [2, [3]], , 4] 中，最外层第三个位置没有元素。深度为 1 时读到 2 就放入结果，[3] 仍作为一个数组保留；最外层的空槽则直接跨过。

## 边界自测

比较 flat([, undefined, [1]], 0) 的长度和内容。它应有两项，第一项是显式存入的 undefined，第二项仍是 [1]。深度取 0 也应返回新的外层数组。

## 提示

将当前剩余深度和正在访问的数组传给递归函数。访问具体下标前检查它是否存在。

## 进阶

用显式栈替代递归来支持极深数组，结果仍须保持从左到右的顺序。

## 动手练习

在本题目录填写 `flat.js`，或在 `ts/flat.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 29/flat.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 29/ts/flat.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
