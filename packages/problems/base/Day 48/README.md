# 解析标准 JSON 文本

## 题目描述

实现一个小型解析器，便于观察文本如何逐步还原为结构数据。每解析完一个值都要知道读到了哪里，方便继续处理外层结构。

实现 parse(text)，支持数组、对象、数字、布尔值、null、字符串转义和嵌套结构。遇到格式错误抛出 SyntaxError，禁止借助 eval 或原生 JSON.parse。

## 要求

1. 严格匹配 JSON 的语法，包括数值前导零、字符串转义和四种允许的空白。
2. 复合结构可能嵌套。输入末尾出现第二个值应报错。
3. 键为 `__proto__` 时创建普通自有属性，不修改结果的原型。

## 函数签名

```ts
type JSONValue = null | boolean | number | string | JSONValue[] | {
  [key: string]: JSONValue
}
declare function parse(text: string): JSONValue
```

## 示例

```js
parse('{"result":[-2.5,true,null]}')
// { result: [-2.5, true, null] }

parse('"a\\nb"') // 字符串中间有一个换行符
parse('[1,]') // 抛出 SyntaxError
```

### 解析游标何时算读完整段输入

读到 [ 时进入数组，读完一个值后只能遇到逗号或右括号。读完最外层后仍应跳过末尾空白并检查结尾，所以 true false 即使前半段合法也须报错。

## 边界自测

分别输入 01、[1,] 和带换行转义的字符串。前两种应抛出 SyntaxError；第三种应返回含实际换行符的字符串。对象键 `__proto__` 也要作为普通自有键保存。

## 提示

用共享游标记录当前位置。读值时按首字符选择对象、数组、字符串或字面量的分支。每种复合结构负责消费自己的结束符。

## 进阶

增加 reviver 回调，按从子节点到父节点的顺序处理构建好的值。

## 动手练习

在本题目录填写 `parse.js`，或在 `ts/parse.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 48/parse.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 48/ts/parse.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
