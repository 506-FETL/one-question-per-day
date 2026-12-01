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
declare function pollPages<T>(request: (cursor: string | null) => Promise<Page<T>>): Promise<T[]>
```

## 示例

```js
await pollPages(async cursor => cursor === null
  ? { values: [3, 5], next: 'p2' }
  : { values: [8], next: null })
// [3, 5, 8]
```

### 结束标志来自下一页游标

第一轮用 null 请求，得到 [3, 5] 和 p2；第二轮必须传 p2，得到 [8] 和 null。返回 [3, 5, 8]，顺序取决于页面与页内位置。

## 边界自测

中间页即便 values 为空，只要 next 仍有值就要翻页。遇到已使用过的游标应终止并报错，不能继续请求相同页面或交付缺页的成功结果。

## 提示

为循环维护当前游标与已经访问的游标集合。下一页依赖本页的游标，因此不能一次启动全部请求。

## 进阶

写成异步生成器，按页交付数据，并支持 AbortSignal 取消。

## 动手练习

在本题目录填写 `pollPages.js`，或在 `ts/pollPages.ts` 中完成 TypeScript 版本。以下命令从仓库根目录运行，分别验证两个版本。

```sh
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 79/pollPages.spec.js"
pnpm --dir packages/problems/base exec vitest run --environment jsdom "Day 79/ts/pollPages.spec.ts"
```

完成后可对照 `answer.js` 和 `ts/answer.ts` 查看参考实现。
