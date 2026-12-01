<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 输入时格式化电话号码

## 题目描述

实现一个可以逐字输入、退格和整段粘贴的电话号码字段。演示的是十位数字的分组格式：前三位为区号，随后三位为一组，最后四位为一组。每次编辑都按当前数字个数重新格式化。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

输入、粘贴或删除数字，观察括号和连字符。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 依次输入 123，再输入 4 | 先为 123，再为 (123)4 | 第四个数字触发区号括号 |
| 输入到 123456，再输入 7 | 显示从 (123)456 变为 (123)456-7 | 第七个数字触发连字符 |
| 粘贴 416 728 9031 ext 99 | 输入框显示 (416)728-9031 | 只取前十个数字，多余内容舍弃 |

<!-- #endregion steps -->

## 接口与行为

只保留前 10 个数字。输入第 4 位时为前三位补括号，输入第 7 位时在后半段前插入连字符。

| 参数或状态 | 类型或入口 | 约定 |
| --- | --- | --- |
| 输入 | `input 的当前文本` | 允许键入和粘贴，将非数字字符滤掉，最多保留十位。 |
| formatPhoneNumber | `(value: string) => string` | 返回分组后的字符串，清空输入返回空串。 |
| 显示值 | `string` | 保留前导零，字符数跨越 3 位或 6 位时重新决定分隔符。 |

## 类型定义

```ts
// #region signature
declare function formatPhoneNumber(value: string): string
// #endregion signature
```

## 用法示例

### 观察格式化边界

```ts
// #region usage
const phone = ref('')
function onInput(event: Event) {
  const input = event.currentTarget as HTMLInputElement
  phone.value = formatPhoneNumber(input.value)
  input.value = phone.value
}
// 立即更新输入框显示，处理粘贴无效字符但结果没有变化的情况。
// #endregion usage
```

<!-- #region edges -->

## 边界条件

删除数字应重新计算分隔符。光标位置可作为扩展练习。

<!-- #endregion edges -->

## 实现提示

清洗后要把结果显示回输入框。特别检查在十位满额时又输入一个字符：响应式值可能没有变化，但 DOM 中的多余字符仍须去掉。

<!-- #region further -->

## 进阶

记住光标左侧有几个数字，重新格式化后定位到对应位置。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 12。编辑 `PhoneNumberInput.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/12/PhoneNumberInput.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
