# 等概率打乱数组

## 题目描述

为待答题顺序生成随机排列。实现既要保留原有元素，又要避免某一排列的出现概率偏高。

原地随机排列数组。任意一种排列都应以相同概率出现，允许传入独立随机数函数测试。

## 要求

1. 返回传入的数组引用，排列前后元素及出现次数一致。
2. 每轮只从尚未固定的前缀抽样。
3. 空数组和单元素数组不调用随机数函数。

## 函数签名

```ts
export function shuffle<T>(items: T[], random = Math.random): T[] {
  // 在这里完成实现
}
```

## 示例

```js
const items = ['甲', '乙', '丙']
const result = shuffle(items, () => 0)

result // ['乙', '丙', '甲']
result === items // true
```

## 提示

从末尾向前处理。每次从包含当前位置在内的未确定区间里等概率选一个下标交换。

## 进阶

用小数组枚举随机选择路径，验证每种排列有相同数量的生成路径。

## 文件说明

- JavaScript 练习填写 `shuffle.js`，运行 `shuffle.spec.js`。
- TypeScript 练习填写 `ts/shuffle.ts`，运行 `ts/shuffle.spec.ts`。
- 参考实现放在两个版本各自的 `answer` 文件中。
