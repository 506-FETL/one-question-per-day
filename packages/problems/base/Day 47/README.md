# 把 JavaScript 值序列化成 JSON

## 题目描述

写一个基础 JSON 编码器，把内存结构转成稳定的文本。它会遇到字符串里的控制字符、数组中的空位置和无法被表示的属性。

实现 stringify(value)，支持基本类型、数组、普通对象和 toJSON。忽略对象中的不可序列化属性，数组中的相应位置用 null。循环引用和 bigint 报错。

## 要求

1. 返回有效的 JSON 文本，并转义引号、反斜杠和控制字符。
2. 数组保留原长度和顺序，非有限数字转为 null。
3. 对象仅访问可枚举自有字符串键。原始类型包装对象按普通对象处理。
4. 调用对象的 toJSON 后再编码，发现循环引用或 bigint 时抛出 TypeError。

## 函数签名

```ts
export function stringify(value: unknown): string | undefined {
  // 在这里完成实现
}
```

## 示例

```js
stringify({ status: '好', data: [undefined, 2], skip: undefined })
// '{"status":"好","data":[null,2]}'

stringify(Infinity) // 'null'
stringify(4n) // 抛出 TypeError
```

## 提示

递归区分数组和对象。对数组始终访问每个位置，对象逐个检查可枚举字符串键。用当前递归路径检测环，离开分支时移除对象。

## 进阶

然后支持 replacer 和缩进，并处理 Number、String、Boolean 的包装对象。

## 文件说明

- JavaScript 练习填写 `stringify.js`，运行 `stringify.spec.js`。
- TypeScript 练习填写 `ts/stringify.ts`，运行 `ts/stringify.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
