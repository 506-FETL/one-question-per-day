# 沿矩阵的折线路径读取字符

## 题目描述

矩阵包含许多噪声字符，消息被放在一条左右递进、上下反弹的路径上。需要按轨迹恢复消息。

从左上角出发，每向右一列走一行，先向下后向上，碰到上下边界就改变方向。按轨迹连接字符。

## 要求

1. 输入为行宽一致的字符矩阵，从第 0 行第 0 列出发。
2. 每列读取一次字符，碰到首行或末行后改变下一步方向。
3. 只有一行时从左到右直接读取，空矩阵返回空字符串。

## 函数签名

```ts
declare function decode(matrix: readonly (readonly string[])[]): string
```

## 示例

```js
const grid = [
  ['A', 'B', 'C', 'D', 'E'],
  ['F', 'G', 'H', 'I', 'J'],
  ['K', 'L', 'M', 'N', 'O'],
]

decode(grid) // 'AGMIE'
decode([['一', '二']]) // '一二'
```

### 把访问坐标写出来

题中三行五列的矩阵依次访问 (0,0)、(1,1)、(2,2)、(1,3)、(0,4)，对应 A、G、M、I、E。每一步列号加一，只有行号的移动方向会折返。

## 边界自测

给出两行但只有一列的矩阵，答案应只含左上角字符。给出一行多列时，每一步留在第 0 行，结果就是这一行的拼接。

## 提示

行号和纵向步长是两份独立状态。每读完一列，预测下一行是否越界，必要时将步长取反。

## 进阶

输出字符之外的坐标序列，并为每个字符还原它在矩阵中的位置。

## 动手练习

在本题目录填写 `decode.js`，或在 `ts/decode.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 35/decode.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 35/ts/decode.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
