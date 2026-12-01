<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 保留最新回调的延时器

## 题目描述

编辑留言时，用户可以先启动倒计时，再继续改字。请实现一个单次计时器，800 ms 到点后抄下那一刻输入框里的内容。开始、取消以及编辑文字是三种不同操作。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

开始计时后修改文字，或在到期前取消。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 保留「甲」，开始计时 | 开始按钮暂时禁用，取消按钮可用 | 同一时刻只有一个计时任务 |
| 到期前改成「乙」，等到 800 ms | 结果显示乙 | 编辑只改变届时要读的内容 |
| 再开始，改成「丙」并取消，等满 800 ms | 仍显示上一次的乙 | 取消不能清空已完成的结果 |

<!-- #endregion steps -->

## 接口与行为

入参是回调和毫秒延迟。变更延迟会重启计时，单独变更回调只替换执行目标。传入 null 暂停。

| 参数或状态 | 类型或入口 | 约定 |
| --- | --- | --- |
| callback | `() => void` | 到期时执行当前回调一次，修改输入不会推迟截止时间。 |
| delay | `Ref<number 或 null>` | 毫秒数。改成新的时长会重新计时，改成 null 会取消待执行任务。 |
| 卸载 | `清理` | 取消当前任务，已产生的抄录保留到实例结束。 |

## 类型定义

```ts
// #region signature
declare function useTimeout(callback: () => void, delay: Ref<number | null>): void
// #endregion signature
```

## 用法示例

### 延迟读取最新输入

```ts
// #region usage
const message = ref('')
const delay = ref<number | null>(null)
useTimeout(() => {
  console.log(message.value)
  delay.value = null
}, delay)
// 给 delay.value 赋 800 开始计时
// #endregion usage
```

<!-- #region edges -->

## 边界条件

延迟为 0 时也应安排异步任务。组件卸载后取消未执行的任务。

<!-- #endregion edges -->

## 实现提示

观察 delay 并在监听失效时清理定时器。回调触发时读取 value.value，才能拿到编辑后的文字。

<!-- #region further -->

## 进阶

增加暂停和恢复，同时保留已经等待的时间。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 04。编辑 `Timeout.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/04/Timeout.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
