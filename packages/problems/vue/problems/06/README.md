<script setup lang="ts">
import Reference from './answer.vue'
</script>

<!-- #region problem -->

# 从异步函数读取数据和错误

## 题目描述

两个查询按钮读取不同资源。A 要等 450 ms，B 只等 150 ms。用户可以在 A 返回前改选 B，也可能遇到错误或暂停读取。完成读取逻辑，使界面始终反映用户最后一次选择。

<!-- #endregion problem -->

<a class="practice-jump" href="#my-exercise">跳到我的练习</a>

## 参考演示

先后选择两个资源，再试一次失败和暂停。

<Reference />

<!-- #region steps -->

## 操作与预期结果

| 操作 | 应看到的结果 | 验证的行为 |
| --- | --- | --- |
| 查询 B，紧接着查询 A | 先显示「读取中」，最后为 A | 较早的 B 即便先完成也没有提交权 |
| 查询 A 后马上切到 B，等两个请求均结束 | 最终仍显示 B | 较慢的旧 A 不能覆盖 B |
| 点「模拟失败」，等待读取失败，再点「暂停」 | 先显示「读取失败」，随后显示「已暂停」 | 拒绝和暂停是两个不同状态 |

<!-- #endregion steps -->

## 接口与行为

提供 data、error 和 loading。key 为 null 时暂停，key 发生变化时读取新数据。较慢的旧请求不得覆盖新的结果。

| 参数或状态 | 类型或入口 | 约定 |
| --- | --- | --- |
| key | `Ref<string 或 null>` | 资源的标识。null 表示暂停，清除上次请求状态。 |
| fetcher | `(key: string) => Promise<T>` | 以当前 key 请求；抛错和拒绝都进入失败分支。 |
| 返回值 | `Ref<RequestState<T>>` | 读取中仅 loading 为 true。结束时 loading 为 false，成功提供 data，失败提供 error。 |

## 类型定义

```ts
// #region signature
interface RequestState<T> {
  loading: boolean
  data?: T
  error?: unknown
}

declare function useSWR<T>(key: Ref<string | null>, fetcher: (key: string) => Promise<T>): Ref<RequestState<T>>
// #endregion signature
```

## 用法示例

### 切换资源标识

```ts
// #region usage
const fetchLabel = async (key: string) => key.toUpperCase()
const key = ref<string | null>('a')
const state = useSWR(key, fetchLabel)
key.value = 'b'
// Vue 模板读取 state.loading、state.data 和 state.error
// #endregion usage
```

<!-- #region edges -->

## 边界条件

同步抛错和 Promise 拒绝都进入错误状态。读取到 0、空字符串或 false 也算成功。

<!-- #endregion edges -->

## 实现提示

在 watch 的回调中为每次请求注册 onCleanup。切换 key 或卸载后，旧请求即使履约也不能写入当前的响应式状态。

<!-- #region further -->

## 进阶

给相同 key 的读取添加缓存和请求去重，过期时重新验证。

<!-- #endregion further -->

## 动手练习

从仓库根目录运行 `pnpm problem:vue`，在右上角选择 Day 06。编辑 `Request.vue` 中的 TODO，在「我的练习」中按上表核对。

```sh
pnpm --dir packages/problems/vue exec vitest run problems/06/Request.spec.ts
```

测试导入练习文件。实现完成后，可在同目录的 `answer.vue` 对照参考实现。
