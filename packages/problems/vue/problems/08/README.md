<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 跟踪元素的指针悬停状态

## 题目描述

卡片需要在鼠标进入时显示说明，离开时恢复。除了能看到视觉变化，调用组件还要能读出布尔状态。请让元素的绑定与指针事件保持同步。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

将指针移入框内，再移出边界。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 指针移到虚线框外 | 显示「将指针移入这里」 | 初始区域处在空闲状态 |
| 移入区域并在内部移动 | 保持「已悬停」，区域高亮 | 在内部移动不算离开 |
| 移出边界 | 恢复初始文字和边框 | 根据真实指针状态恢复 |

<!-- #endregion steps -->

## 接口与行为

返回可绑定到元素的 ref 和布尔状态。指针进入设为 true，离开设为 false。

| 参数或状态 | 类型或入口 | 约定 |
| --- | --- | --- |
| 绑定节点 | `模板 ref` | 绑定到实际接收指针事件的区域。替换节点后，旧节点不再更新状态。 |
| hovered | `Ref<boolean>` | 进入为 true，移出为 false；未绑定时为 false。 |

## 类型定义

```ts
// #region signature
declare function useHover(): { element: Ref<HTMLElement | null>, hovered: Ref<boolean> }
// #endregion signature
```

## 用法示例

### 用元素引用建立监听

```ts
// #region usage
const { element, hovered } = useHover()
// 模板使用 ref="element" 绑定元素，并用 hovered 更新文案。
// #endregion usage
```

<!-- #region edges -->

## 边界条件

绑定对象更换或组件卸载时，移除旧元素上的监听器。

<!-- #endregion edges -->

## 实现提示

watch 模板 ref，节点出现后添加 pointerenter 与 pointerleave，清理时必须移除先前节点上的两个监听器。

<!-- #region further -->

## 进阶

讨论指针设备与触摸设备的差别，增加聚焦时显示提示的键盘路径。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 08。编辑 `Hover.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/08/Hover.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
