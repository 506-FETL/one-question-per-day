# 生成闭区间内的整数

## 题目描述

实现一个可以用 for...of 读取的数值范围。不必事先创建数组，调用方可能只读取开头几个值。

## 要求

1. 起点和终点均包含在结果内。
2. 起点大于终点时为空。
3. 输入为安全整数，按需逐个生成。

## 函数签名

```ts
declare function range(from: number, to: number): Iterable<number>
```

## 示例

```js
Array.from(range(-1, 2)) // [-1, 0, 1, 2]
Array.from(range(4, 4)) // [4]
Array.from(range(4, 2)) // []
```

### 只取需要的前几项

range(-1, 2) 表示闭区间，展开后有四项。实际调用方还可以在 for…of 循环拿到第一项后 break，因此不能要求先产生整个区间才开始返回。

## 边界自测

当 from 和 to 相等时仍有一个整数可取；from 大于 to 则从第一步起就结束。用跨度很大的区间只消费前两项，可以发现预先分配整个数组的实现。

## 提示

使用生成器函数，保存当前下标并分步 yield。

## 进阶

增加正负步长，拒绝 0 步长，并明确跨过终点的行为。

## 动手练习

在本题目录填写 `range.js`，或在 `ts/range.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 65/range.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 65/ts/range.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
