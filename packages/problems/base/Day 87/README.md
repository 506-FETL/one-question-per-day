# 把下划线分隔的字段改为驼峰

## 题目描述

后端常用下划线命名字段，而前端代码习惯使用小驼峰。在值进入视图模型前转换字段名。

## 要求

1. 单个下划线左侧是小写字母或数字、右侧是小写字母时，移除下划线并把右侧字母改为大写。
2. 保留首尾下划线和连续下划线。
3. 大写字母和数字不需要改变。

## 函数签名

```ts
declare function camelCase(text: string): string
```

## 示例

```js
camelCase('total_order_count') // 'totalOrderCount'
camelCase('_raw__value_') // '_raw__value_'
```

### 决定一个下划线是否是分隔符

逐段看 total_order_count，两个单下划线都连接小写单词，所以它们消失，后面的 o 和 c 升成大写。开头、末尾和连续下划线各有原始含义，需保留。

## 边界自测

本题把小写字母或数字与后续小写字母之间的单下划线视为分隔符。对 v2_name 得到 v2Name，对 raw__name 与 raw_ID 则分别保留原样。

## 提示

找出位于单词之间、后跟小写字母的单个下划线。不要误删首尾的标记字符。

## 进阶

创建对象级转换器，处理嵌套数组和新旧键转换后冲突的情况。

## 动手练习

在本题目录填写 `camelCase.js`，或在 `ts/camelCase.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 87/camelCase.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 87/ts/camelCase.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
