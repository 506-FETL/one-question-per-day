<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 在点击面板外侧时关闭面板

## 题目描述

操作面板需要在点击外侧时关闭。触发按钮、面板和面板内的内容属于同一内部区域。在外部点一下就关闭，在内部继续操作则应保持展开。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

打开面板，分别点面板内容与外部区域。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 点「打开面板」 | 面板出现，aria-expanded 为 true | 打开按钮本身也算内部 |
| 再点「这里是面板内部」 | 面板仍可见 | 点击后代也命中内部区域 |
| 点虚线框「这里是面板外部」 | 面板关闭，aria-expanded 为 false | 监听范围覆盖区域之外 |

<!-- #endregion steps -->

## 接口与行为

点击面板及其任意后代不会调用回调。点击同一文档中其他位置时调用最新的回调。

| 参数或状态 | 类型或入口 | 约定 |
| --- | --- | --- |
| onOutside | `(event: MouseEvent) => void` | 文档内点击发生在绑定区域外时接收原始事件。 |
| 绑定位置 | `模板 ref` | 绑定到同时包住触发按钮和面板的那个容器。 |
| 展开状态 | `aria-expanded` | 点击内部内容保持展开，打开按钮可主动切换，点击外部关闭。 |

## 类型定义

```ts
// #region signature
declare function useClickOutside(onOutside: (event: MouseEvent) => void): Ref<HTMLElement | null>
// #endregion signature
```

## 用法示例

### 把触发器与面板放在同一个区域

```ts
// #region usage
const open = ref(false)
const region = useClickOutside(() => { open.value = false })
// 给承载触发按钮和面板的容器绑定 ref="region"。
// #endregion usage
```

<!-- #region edges -->

## 边界条件

ref 尚未绑定时忽略事件。组件卸载时清除全局监听器。

<!-- #endregion edges -->

## 实现提示

在模板 ref 指向真实节点后开始监听其 ownerDocument。节点更换或卸载时用相同捕获选项移除监听器，以免一次点击触发多次。

<!-- #region further -->

## 进阶

支持多个区域共同构成内部范围，例如面板和经过 Teleport 渲染的下拉内容。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 17。编辑 `ClickOutside.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/17/ClickOutside.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
