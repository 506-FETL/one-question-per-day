<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 跟踪目标区域是否拥有焦点

## 题目描述

姓名表单内有两个输入框。只要焦点还在姓氏或名字中的任一项，整组就应显示为正在编辑。请根据焦点移动的目的地判断是否离开了这个区域。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

用 Tab 在两个输入框与区域外按钮之间移动。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 聚焦「姓氏」 | 状态为「区域内有焦点」 | 任一后代获得焦点都算进入 |
| 按 Tab 移到「名字」 | 仍显示区域内有焦点 | 同组内的切换不能触发退出 |
| 再按 Tab 到「移出输入区」 | 显示「区域内无焦点」 | 此按钮位于边框之外 |

<!-- #endregion steps -->

## 接口与行为

返回目标 ref 和布尔状态。焦点移到同一容器的另一个子元素时仍应保持 true。

| 参数或状态 | 类型或入口 | 约定 |
| --- | --- | --- |
| 容器 | `绑定事件的 div` | 两个输入框都在容器内，外部按钮不在内。 |
| focused | `Ref<boolean>` | 区域或后代拥有焦点时为 true。 |
| relatedTarget | `EventTarget 或 null` | 移焦时指向下一个接收者；用它判断是否仍在容器中。 |

## 类型定义

通过 focusin/focusout 更新 `focused: Ref<boolean>`。

```ts
// #region signature
declare const focused: Ref<boolean>
declare function handleBlur(event: FocusEvent): void
// #endregion signature
```

## 用法示例

### 判断焦点是否从整个区域移出

```ts
// #region usage
const focused = ref(false)
function onFocusOut(event: FocusEvent) {
  const region = event.currentTarget as HTMLElement
  const next = event.relatedTarget
  if (!(next instanceof Node) || !region.contains(next))
    focused.value = false
}
// #endregion usage
```

<!-- #region edges -->

## 边界条件

支持键盘操作。组件卸载或目标更换时移除监听。

<!-- #endregion edges -->

## 实现提示

给包含两个 label 的 div 添加冒泡事件。relatedTarget 也可能是 null，此时按已经离开该区域处理。

<!-- #region further -->

## 进阶

覆盖按钮、输入框和含 Shadow DOM 的区域，验证键盘焦点移动。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 13。编辑 `FocusRegion.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/13/FocusRegion.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
