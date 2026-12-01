<script setup lang="ts">
import Skeleton from '@/components/ui/skeleton.vue'
</script>

<template>
  <div class="w-full min-h-screen flex items-center justify-center px-4">
    <div class="flex flex-col space-y-6 w-full max-w-md">
      <Skeleton class="h-48 w-full rounded-xl" />
      <div class="space-y-3">
        <Skeleton class="h-5 w-3/4" />
        <Skeleton class="h-5 w-2/3" />
        <Skeleton class="h-5 w-1/2" />
      </div>
      <div class="space-y-2">
        <Skeleton class="h-4 w-full" />
        <Skeleton class="h-4 w-5/6" />
        <Skeleton class="h-4 w-2/3" />
      </div>
    </div>
  </div>
</template>
