# 记录方法调用同时执行原逻辑

## 题目描述

有些测试不仅需要观察返回值，还要确认某个对象方法用什么参数调用。封装一个可以恢复的观察器。

## 要求

1. 调用被观察方法时照常执行原方法，保持 this 和返回值。
2. 按调用顺序记录每次的参数数组。
3. restore() 恢复原来的方法，重复恢复也应安全。

## 函数签名

```ts
interface Spy {
  calls: unknown[][]
  restore: () => void
}
declare function spyOn<T extends object>(target: T, key: keyof T): Spy
```

## 示例

```js
const meter = { value: 2, add(amount) { this.value += amount; return this.value } }
const spy = spyOn(meter, 'add')
meter.add(4) // 6
spy.calls // [[4]]
spy.restore()
meter.add(3) // 9
spy.calls // [[4]]
```

### 监听方法但保留原有行为

给 meter.add 装上记录器后调用 add(4)，调用记录增加一条 [4]，meter.value 仍从 2 增为 6。restore 后再次调用 add(3)，计数值变为 9，旧记录停在一条。

## 边界自测

若方法来自原型，恢复时应撤掉刚加在对象上的包装，从而继续沿原型寻找方法。让原方法抛错时，也应记录这次参数并把同一个错误交还调用方。

## 提示

保存原属性描述符，再用转发函数记录参数。需要区分对象自己的方法与原型方法。

## 进阶

额外记录每次执行的返回值与异常，并支持对 getter 调用做观察。

## 动手练习

在本题目录填写 `spyOn.js`，或在 `ts/spyOn.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 64/spyOn.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 64/ts/spyOn.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
