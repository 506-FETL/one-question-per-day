<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 封装开关状态的反转操作

## 题目描述

通知设置只有开、关两个状态。请把状态和「反转当前值」封装起来，让按钮外观、文案和辅助技术读到的状态始终一致。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

切换通知，核对按钮文字与开关位置。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 首次进入 | 通知（关），aria-pressed 为 false | 演示采用默认初值 |
| 点一次通知按钮 | 通知（开），开关指示移到另一端 | 布尔值和文案同步 |
| 快速再点两次 | 最后仍为开 | 两次反转都生效 |

<!-- #endregion steps -->

## 接口与行为

接收可选初始状态，默认关闭。调用 toggle 会反转当时的值。

| 参数或状态 | 类型或入口 | 约定 |
| --- | --- | --- |
| initial | `boolean，可选` | 只用于创建实例，省略时初始关闭。 |
| enabled | `Ref<boolean>` | 决定按钮文案和 aria-pressed。 |
| toggle | `() => void` | 每次调用都反转当时的值。 |

## 类型定义

```ts
// #region signature
declare function useToggle(initial?: boolean): { enabled: Ref<boolean>, toggle: () => void }
// #endregion signature
```

## 用法示例

### 让按钮反映开关状态

```ts
// #region usage
const { enabled, toggle } = useToggle(false)
// 按钮使用 :aria-pressed="enabled" 和 @click="toggle"。
// #endregion usage
```

<!-- #region edges -->

## 边界条件

同一批次内调用两次也要保留两次反转。按钮用 aria-pressed 暴露状态。

<!-- #endregion edges -->

## 实现提示

toggle 每次读取并反转 enabled.value，模板把同一份值同时提供给文字和 aria-pressed。

<!-- #region further -->

## 进阶

增加显式设置的接口，允许调用方决定是否使用受控状态。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 09。编辑 `Toggle.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/09/Toggle.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
