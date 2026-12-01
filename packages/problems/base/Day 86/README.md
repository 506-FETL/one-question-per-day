# 将十六进制颜色拆成 RGBA

## 题目描述

颜色配置既可能使用缩写十六进制字符串，也可能在末尾记录透明度。统一输出字符串用来调试或生成样式。

## 要求

1. 支持 RGB、RGBA、RRGGBB 和 RRGGBBAA 四种位数，开头需要 #。
2. RGB 通道为 0–255，alpha 为 0–1，保留最多三位小数。
3. 无效的字符或长度抛出 TypeError。

## 函数签名

```ts
export function hexToRgba(_input: string): string {
  // 在这里完成实现
}
```

## 示例

```js
hexToRgba('#08f') // 'rgba(0, 136, 255, 1)'
hexToRgba('#f008') // 'rgba(255, 0, 0, 0.533)'
```

## 提示

先将缩写字符成对重复，再每两位解析一个通道。透明度在无输入时使用 255。

## 进阶

解析并转换 hsl()，写往返测试比较颜色精度。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
