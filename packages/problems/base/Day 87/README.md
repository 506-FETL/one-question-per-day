# 把下划线分隔的字段改为驼峰

## 题目描述

后端常用下划线命名字段，而前端代码习惯使用小驼峰。在值进入视图模型前转换字段名。

## 要求

1. 内部下划线后的小写字母改为大写，并移除连接用的下划线。
2. 保留首尾下划线和连续下划线。
3. 大写字母和数字不需要改变。

## 函数签名

```ts
export function camelCase(_text: string): string {
  // 在这里完成实现
}
```

## 示例

```js
camelCase('total_order_count') // 'totalOrderCount'
camelCase('_raw__value_') // '_raw__value_'
```

## 提示

找出位于单词之间、后跟小写字母的单个下划线。不要误删首尾的标记字符。

## 进阶

创建对象级转换器，处理嵌套数组和新旧键转换后冲突的情况。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
