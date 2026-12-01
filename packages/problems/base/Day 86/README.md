# 将十六进制颜色拆成 RGBA

## 题目描述

颜色配置既可能使用缩写十六进制字符串，也可能在末尾记录透明度。统一输出字符串用来调试或生成样式。

## 要求

1. 支持 RGB、RGBA、RRGGBB 和 RRGGBBAA 四种位数，开头需要 #。
2. RGB 通道为 0–255，alpha 为 0–1，保留最多三位小数。
3. 无效的字符或长度抛出 TypeError。

## 函数签名

```ts
declare function hexToRgba(input: string): string
```

## 示例

```js
hexToRgba('#08f') // 'rgba(0, 136, 255, 1)'
hexToRgba('#f008') // 'rgba(255, 0, 0, 0.533)'
```

### 短色值的每一位代表什么

以 #f008 为例，四位各自重复一次，得到 ff、00、00、88。前三个通道是 255、0、0，最后一个字节是 136；透明度 136 / 255 按题意保留三位小数为 0.533。

## 边界自测

没有透明度字节时按完全不透明处理。#0000 应得到透明度 0，不能因为 0 是假值而回退成 1。五位长度或含非十六进制字符的输入应抛出 TypeError。

## 提示

先将缩写字符成对重复，再每两位解析一个通道。透明度在无输入时使用 255。

## 进阶

解析并转换 hsl()，写往返测试比较颜色精度。

## 动手练习

在本题目录填写 `hexToRgba.js`，或在 `ts/hexToRgba.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 86/hexToRgba.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 86/ts/hexToRgba.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
