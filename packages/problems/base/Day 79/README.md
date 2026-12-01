# 逐页拉取并合并数据

## 题目描述

一个服务受响应大小限制，返回本页数据和下一页游标。调用方想获得一个合并后的数组，而无需自己维护游标。

## 要求

1. 从初始游标 null 开始，按页串行请求。
2. 服务返回 next 为 null 时结束，按页面顺序合并。
3. 将请求错误原样交给调用方，并检测反复出现的游标。

## 函数签名

```ts
interface Page<T> {
  values: readonly T[]
  next: string | null
}

export async function pollPages<T>(_request: (cursor: string | null) => Promise<Page<T>>): Promise<T[]> {
  // 在这里完成实现
}
```

## 示例

```js
await pollPages(async cursor => cursor === null
  ? { values: [3, 5], next: 'p2' }
  : { values: [8], next: null })
// [3, 5, 8]
```

## 提示

为循环维护当前游标与已经访问的游标集合。下一页依赖本页的游标，因此不能一次启动全部请求。

## 进阶

写成异步生成器，按页交付数据，并支持 AbortSignal 取消。

## 文件说明

JavaScript 的题目、测试和答案在当前目录中，TypeScript 版本见 ts/。
