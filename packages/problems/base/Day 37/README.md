# 用管道组合一元函数

## 题目描述

数据处理往往由清洗、转换、格式化等多个小函数组成。调用方想声明执行顺序后反复使用，不必嵌套函数调用。

实现 pipe(...steps)，按传入顺序依次处理一个值，空管道原样返回输入。

## 要求

1. 按传入顺序调用函数，后一步收到上一步返回值。
2. 这一版本的各步使用相同类型，空管道返回输入。
3. 函数内部抛出的错误向调用方传播。

## 函数签名

```ts
export function pipe<T>(...steps: ((value: T) => T)[]): (value: T) => T {
  // 在这里完成实现
}
```

## 示例

```js
const normalize = pipe(text => text.trim(), text => text.toUpperCase())

normalize('  ready  ') // 'READY'
pipe()(7) // 7
```

## 提示

将输入作为 reduce 的初始值，累积值就是下一步的入参。

## 进阶

实现 compose 作为从右向左执行的版本，再让 TypeScript 检查相邻函数的入参和出参是否匹配。

## 文件说明

- JavaScript 练习填写 `pipe.js`，运行 `pipe.spec.js`。
- TypeScript 练习填写 `ts/pipe.ts`，运行 `ts/pipe.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
