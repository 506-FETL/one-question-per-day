# 根据排除条件过滤对象列表

## 题目描述

列表页面可能同时收到若干条排除条件，例如隐藏某种状态的记录，或者不显示特定分类。逐条条件对整个列表重新过滤会生成许多中间数组，也容易误把字段名和值都当成对象的属性来取。

实现 `excludeItems(items, excludes)`。每一条条件指定属性键 `k` 和要排除的值 `v`。只要一个对象满足任意一条条件，就从结果中移除。

## 函数签名

```ts
interface Exclusion<T> {
  k: keyof T
  v: T[keyof T]
}

function excludeItems<T extends object>(
  items: readonly T[],
  excludes: readonly Exclusion<T>[],
): T[]
```

## 示例

```js
const items = [
  { name: '调试台', category: '工具', state: '在售' },
  { name: '旧键盘', category: '外设', state: '下架' },
  { name: '触控板', category: '外设', state: '在售' },
]

excludeItems(items, [
  { k: 'category', v: '工具' },
  { k: 'state', v: '下架' },
])
// [{ name: '触控板', category: '外设', state: '在售' }]
```

## 要求

1. 保持保留项的原有顺序，不改动两组输入。
2. 多条条件互为“或”。同一个字段可以有多个排除值。
3. 比较使用 Set 的值相等规则。对象值按引用比较。

## 提示

先把条件按属性键分组，每组的值存入 Set。随后只过滤一次列表，对每个对象查询需要检查的字段。设条件数为 C、涉及字段数为 K、列表长度为 N，目标复杂度为 O(C + NK)。

## 进阶

设计允许同一条条件组合多个字段的版本，并区分“组内同时满足”和“组间任意满足”。

## 文件说明

- JavaScript 模板为 `excludeItems.js`，测试为 `excludeItems.spec.js`。
- TypeScript 模板与测试放在 `ts/`，参考实现分别在 `answer.js` 和 `ts/answer.ts`。
