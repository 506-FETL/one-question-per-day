<script setup lang="ts">
import { useData } from 'vitepress'
import ThemeWithoutFonts from 'vitepress/theme-without-fonts'

const { Layout } = ThemeWithoutFonts
const { page } = useData()
</script>

<template>
  <Layout :class="{ 'exercise-doc': /^(base|framework)\//.test(page.relativePath) }">
    <template #doc-before>
      <PageMetaBadges />
    </template>
  </Layout>
</template>

<style>
.exercise-doc .vp-doc :is(.vp-code-group, .vp-code-block-title),
.exercise-doc .vp-doc div[class*='language-']:not(:where(.vp-code-group *, .vp-code-block-title *)) {
  margin-inline: 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}

.exercise-doc .vp-doc :is(.vp-code-group, .vp-code-block-title) {
  overflow: clip;
}

.exercise-doc .vp-doc :is(.vp-code-group, .vp-code-block-title) :is(.tabs, .vp-code-block-title-bar, div[class*='language-']) {
  margin-inline: 0;
}
</style>
