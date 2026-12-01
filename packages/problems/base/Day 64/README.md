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

export function spyOn<T extends object>(_target: T, _key: keyof T): Spy {
  // 在这里完成实现
}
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

## 提示

保存原属性描述符，再用转发函数记录参数。需要区分对象自己的方法与原型方法。

## 进阶

额外记录每次执行的返回值与异常，并支持对 getter 调用做观察。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
