<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 输入时格式化电话号码

## 题目描述

编写一个受控电话输入。输入和粘贴的内容经过清洗后再展示。

## 接口与行为

只保留前 10 个数字。输入第 4 位时为前三位补括号，输入第 7 位时在后半段前插入连字符。

| 参数或状态 | 类型     | 行为                             |
| ---------- | -------- | -------------------------------- |
| value      | `string` | 输入框当前原始内容               |
| 展示字符串 | `string` | 最多十位数字，分段加括号与连字符 |

## 类型定义

```ts
formatPhoneNumber(value: string): string
```

## 用法示例

### 观察格式化边界

```ts
const phone = ref('')
function onInput(event: Event) {
  const input = event.currentTarget as HTMLInputElement
  phone.value = formatPhoneNumber(input.value)
  input.value = phone.value
}
// 立即更新输入框显示，处理粘贴无效字符但结果没有变化的情况。
```

### 在应用里引入

```html
<script setup lang="ts">
import PhoneNumberInput from './PhoneNumberInput.vue'
</script>

<template>
  <PhoneNumberInput />
</template>
```

### 操作与状态变化

输入 416 时展示 416，继续输入 7 后展示 (416)7，之后输入完整号码得到 (416)728-9031。粘贴带空格的号码得到同样的结果。

## 边界条件

删除数字应重新计算分隔符。光标位置可作为扩展练习。

## 测试要点

处理空字符串、不足四位和超过十位。删除到括号出现之前的长度时恢复纯数字。

## 提示

每次从输入中抽取原始数字。根据数字长度决定是否加括号和连字符。

## 进阶

记住光标左侧有几个数字，重新格式化后定位到对应位置。

## 如何练习

填写 `PhoneNumberInput.vue` 中标出的待实现逻辑，题目页右侧展示当前实现。测试用例放在 `PhoneNumberInput.spec.ts`。

<!-- #endregion problem -->

## 参考演示

<Reference />
