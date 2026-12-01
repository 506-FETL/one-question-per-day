# 每轮从未排序部分挑出最小值

## 题目描述

在当前位置之后找到最小值，只交换一次，让下一个位置尽快固定。

## 要求

1. 修改传入数组并返回原引用。
2. 每轮访问所有尚未固定的值。
3. 本题不要求相同键的项目保持相对顺序。

## 函数签名

```ts
declare function selectionSort(values: number[]): number[]
```

## 示例

```js
selectionSort([4, 0, 6, -3]) // [-3, 0, 4, 6]
selectionSort([0, 0]) // [0, 0]
```

### 每轮只确定一个起始位置

在 [4, 0, 6, -3] 中，从未排序部分选出 -3，与最前面的 4 交换。前缀已确定为 [-3]；第二轮从剩余的 [0, 6, 4] 选 0，第三轮再把 4 放在 6 前。

## 边界自测

最小值已经在当前起点时无需交换。一次远距离交换可能跨过相同值，因此本题无需保证稳定性。返回值与调用方传入的数组应是同一引用。

## 提示

外层位置表示已排序前缀的长度。先记录最小项下标，扫描结束再交换。

## 进阶

修改算法，使相等的项保持相对顺序，比较交换次数和移动次数的变化。

## 动手练习

在本题目录填写 `selectionSort.js`，或在 `ts/selectionSort.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 69/selectionSort.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 69/ts/selectionSort.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
