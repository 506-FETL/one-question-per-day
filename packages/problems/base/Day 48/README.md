# 解析标准 JSON 文本

## 题目描述

实现一个小型解析器，便于观察文本如何逐步还原为结构数据。每解析完一个值都要知道读到了哪里，方便继续处理外层结构。

实现 parse(text)，支持数组、对象、数字、布尔值、null、字符串转义和嵌套结构。遇到格式错误抛出 SyntaxError，禁止借助 eval 或原生 JSON.parse。

## 要求

1. 严格匹配 JSON 的语法，包括数值前导零、字符串转义和四种允许的空白。
2. 复合结构可能嵌套。输入末尾出现第二个值应报错。
3. 键为 **proto** 时创建普通自有属性，不修改结果的原型。

## 函数签名

```ts
type JSONValue = null | boolean | number | string | JSONValue[] | { [key: string]: JSONValue }

export function parse(text: string): JSONValue {
  // 在这里完成实现
}
```

## 示例

```js
parse('{"result":[-2.5,true,null]}')
// { result: [-2.5, true, null] }

parse('"a\\nb"') // 字符串中间有一个换行符
parse('[1,]') // 抛出 SyntaxError
```

## 提示

用共享游标记录当前位置。读值时按首字符选择对象、数组、字符串或字面量的分支。每种复合结构负责消费自己的结束符。

## 进阶

增加 reviver 回调，按从子节点到父节点的顺序处理构建好的值。

## 文件说明

- JavaScript 练习填写 `parse.js`，运行 `parse.spec.js`。
- TypeScript 练习填写 `ts/parse.ts`，运行 `ts/parse.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
