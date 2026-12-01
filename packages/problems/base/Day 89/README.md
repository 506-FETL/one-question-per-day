# 按路径读取嵌套值

## 题目描述

表格列用字符串配置数据字段，行数据可能没有那条路径。请实现一个可以提供默认值的读取函数。

## 要求

1. 支持点分路径、数组下标以及直接传入键数组。
2. 路径无法继续或最终值为 undefined 时返回默认值。
3. null、false、0 和空字符串是有效结果。

## 函数签名

```ts
declare function getPath(source: unknown, path: string | readonly PropertyKey[], defaultValue?: unknown): unknown
```

## 示例

```js
const data = { profile: [{ nickname: '', age: 0 }] }
getPath(data, 'profile[0].age', -1) // 0
getPath(data, ['profile', 0, 'nickname'], '匿名') // ''
getPath(data, 'profile[1].age', -1) // -1
```

### 缺失字段与合法空值

profile[0].age 会先取 profile，再取下标 0，最后读 age。读到数值 0 说明这条路径有效；profile[1] 不存在时才无法继续，并使用提供的默认值。

## 边界自测

含点的真实键如 'user.name' 可通过键数组 ['user.name'] 原样访问。最终值为 null 时应保留 null，只有路径中断或最终值为 undefined 才回退。

## 提示

把字符串路径拆成段，再逐段读取。每次读取前仅判断接收者是否为 null 或 undefined。

## 进阶

支持括号中的引号和转义，能够访问包含点的字面属性名。

## 动手练习

在本题目录填写 `getPath.js`，或在 `ts/getPath.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 89/getPath.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 89/ts/getPath.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
