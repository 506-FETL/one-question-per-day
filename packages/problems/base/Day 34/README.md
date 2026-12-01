# 等概率打乱数组

## 题目描述

为待答题顺序生成随机排列。实现既要保留原有元素，又要避免某一排列的出现概率偏高。

原地随机排列数组。任意一种排列都应以相同概率出现，允许传入独立随机数函数测试。

## 要求

1. 返回传入的数组引用，排列前后元素及出现次数一致。
2. 每轮只从尚未固定的前缀抽样。
3. 空数组和单元素数组不调用随机数函数。

## 函数签名

```ts
declare function shuffle<T>(items: T[], random?: () => number): T[]
```

## 示例

```js
const items = ['甲', '乙', '丙']
const result = shuffle(items, () => 0)

result // ['乙', '丙', '甲']
result === items // true
```

### 用固定随机源复盘洗牌

给三个元素甲、乙、丙注入始终返回 0 的随机函数。第一轮把甲换到末尾，得到丙、乙、甲；第二轮把丙换到下标 1，得到乙、丙、甲。已经固定的末位不再参与抽取。

## 边界自测

随机函数也可能每轮都选中当前位置，此时排列可以保持原样。测试应核对元素、出现次数和数组引用，不能要求每次洗牌一定改变顺序。

## 提示

从末尾向前处理。每次从包含当前位置在内的未确定区间里等概率选一个下标交换。

## 进阶

用小数组枚举随机选择路径，验证每种排列有相同数量的生成路径。

## 动手练习

在本题目录填写 `shuffle.js`，或在 `ts/shuffle.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 34/shuffle.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 34/ts/shuffle.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
