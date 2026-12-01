# 按路径读取嵌套值

## 题目描述

表格列用字符串配置数据字段，行数据可能没有那条路径。请实现一个可以提供默认值的读取函数。

## 要求

1. 支持点分路径、数组下标以及直接传入键数组。
2. 路径无法继续或最终值为 undefined 时返回默认值。
3. null、false、0 和空字符串是有效结果。

## 函数签名

```ts
export function getPath(
  _source: unknown,
  _path: string | readonly PropertyKey[],
  _defaultValue?: unknown,
): unknown {
  // 在这里完成实现
}
```

## 示例

```js
const data = { profile: [{ nickname: '', age: 0 }] }
getPath(data, 'profile[0].age', -1) // 0
getPath(data, ['profile', 0, 'nickname'], '匿名') // ''
getPath(data, 'profile[1].age', -1) // -1
```

## 提示

把字符串路径拆成段，再逐段读取。每次读取前仅判断接收者是否为 null 或 undefined。

## 进阶

支持括号中的引号和转义，能够访问包含点的字面属性名。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
