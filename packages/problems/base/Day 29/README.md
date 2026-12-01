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

export function flat<T>(array: Nested<T>[], depth = 1): Nested<T>[] {
  // 在这里完成实现
}
```

## 示例

```js
const values = [1, [2, [3]], , 4]

flat(values) // [1, 2, [3], 4]
flat(values, Infinity) // [1, 2, 3, 4]
flat(values, 0) // [1, [2, [3]], 4]
```

## 提示

将当前剩余深度和正在访问的数组传给递归函数。访问具体下标前检查它是否存在。

## 进阶

用显式栈替代递归来支持极深数组，结果仍须保持从左到右的顺序。

## 文件说明

- JavaScript 练习填写 `flat.js`，运行 `flat.spec.js`。
- TypeScript 练习填写 `ts/flat.ts`，运行 `ts/flat.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
