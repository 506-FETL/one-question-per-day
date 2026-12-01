# 用字符串相加实现大整数加法

## 题目描述

两个整数可能超过 JavaScript 数值的安全范围。用十进制字符串读入并输出计算结果。

## 要求

1. 输入只包含 0–9，至少有一位。
2. 不使用 Number 或 BigInt 转换完整输入。
3. 输出移除多余前导零，结果为零时返回 '0'。

## 函数签名

```ts
declare function addDigits(left: string, right: string): string
```

## 示例

```js
addDigits('9999999999999999', '1') // '10000000000000000'
addDigits('000', '00') // '0'
```

### 跨过所有数位的进位

以 '099' 加 '1' 为例，个位 9+1 写 0 进 1，十位 9+1 再写 0 进 1，百位 0+1 写 1，结果为 '100'。两个字符串长度不同时缺失位置按 0 处理。

## 边界自测

试 '999' 加 '1'，两份输入用尽后仍有进位，要多写一个最高位。再试 '000' 加 '0000'，去掉前导零后应留下一个字符 '0'。

## 提示

从个位向最高位扫描，逐位求和并记录进位。用数组收集倒序结果，最后一次反转。

## 进阶

支持正负号，把异号相加转换成两个绝对值的减法。

## 动手练习

在本题目录填写 `addDigits.js`，或在 `ts/addDigits.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 82/addDigits.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 82/ts/addDigits.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
