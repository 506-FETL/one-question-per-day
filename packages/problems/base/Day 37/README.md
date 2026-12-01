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
declare function pipe<T>(...steps: ((value: T) => T)[]): (value: T) => T
```

## 示例

```js
const normalize = pipe(text => text.trim(), text => text.toUpperCase())

normalize('  ready  ') // 'READY'
pipe()(7) // 7
```

### 管道里的值如何传递

先 trim 再转大写时，第一个函数拿到带空格的字符串，第二个拿到清理后的字符串。pipe 创建管道的当下不处理数据，同一管道随后可处理许多输入。

## 边界自测

在中间步骤抛出一个具体的 Error。调用管道应抛出同一个对象，后一步不能收到旧值或被执行。去掉所有步骤时，传入的对象应按原引用返回。

## 提示

将输入作为 reduce 的初始值，累积值就是下一步的入参。

## 进阶

实现 compose 作为从右向左执行的版本，再让 TypeScript 检查相邻函数的入参和出参是否匹配。

## 动手练习

在本题目录填写 `pipe.js`，或在 `ts/pipe.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 37/pipe.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 37/ts/pipe.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
