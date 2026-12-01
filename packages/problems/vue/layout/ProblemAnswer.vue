<script setup lang="ts">
withDefaults(defineProps<{ title?: string, instruction?: string }>(), { title: 'Your Answer' })
</script>

<template>
  <section class="md:w-1/2 md:basis-1/2 flex-1 overflow-y-auto p-6 md:h-screen md:sticky md:top-0">
    <div class="max-w-3xl mx-auto space-y-6">
      <header class="space-y-2">
        <h1 :id="instruction ? 'my-exercise' : undefined" class="text-2xl font-bold tracking-tight">
          {{ title }}
        </h1>
        <p v-if="instruction">{{ instruction }}</p>
      </header>
      <slot />
    </div>
  </section>
</template>
