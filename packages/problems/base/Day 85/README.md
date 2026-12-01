# 用逐位借位实现大整数减法

## 题目描述

两个十进制整数用文本表示，不能直接转换为可以精确运算的 Number。请计算两者之差。

## 要求

1. 输入为非负整数，且第一个输入不小于第二个。
2. 使用个位到高位的逐位借位，不转换完整输入。
3. 返回最短的十进制表示。

## 函数签名

```ts
declare function subtractDigits(larger: string, smaller: string): string
```

## 示例

```js
subtractDigits('10000000000000000', '2') // '9999999999999998'
subtractDigits('0024', '24') // '0'
```

### 借位怎样穿过连续的零

用 '1000' 减 '2'，个位从高位借 1 后写 8；十位和百位的 0 又各需向上借，均写 9；千位被借走后为 0。去掉前导零得到 '998'。

## 边界自测

给 '0024' 和 '24'，它们表达同一个数，结果应是单个 '0'。比较大小与处理借位都按数值含义进行，输入字符串可能带前导零。

## 提示

某一位减去借位和被减数字后为负，就加上十并向下一位继续借位。

## 进阶

放宽两个输入的顺序限制，让结果支持负号。

## 动手练习

在本题目录填写 `subtractDigits.js`，或在 `ts/subtractDigits.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 85/subtractDigits.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 85/ts/subtractDigits.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
