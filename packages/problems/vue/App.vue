<script setup lang="ts">
import { defaultUrlDay } from '@one-question-per-day/shared'
import { computed } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import ModeToggle from '@/components/ModeToggle.vue'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { SkeletonCard } from './layout'

const router = useRouter()
const route = useRoute()

const paths = Object.keys(import.meta.glob('./problems/*/index.vue'))
const dirs = Array.from(new Set(paths.map(p => p.split('/')[2]))).sort()
const allProblems = dirs.map((dir) => {
  return { day: dir, url: `/${dir}` }
})

const urlDay = computed({
  get: () => route.path === '/' ? localStorage.getItem('urlDay') || defaultUrlDay : route.path,
  set: (day) => {
    localStorage.setItem('urlDay', day)
    if (route.path !== day)
      router.push(day)
  },
})
</script>

<template>
  <div class="relative min-h-screen flex flex-col bg-linear-to-br">
    <div class="pt-4 pl-4 z-20 fixed">
      <ModeToggle />
    </div>

    <div class="fixed top-4 right-4 z-20">
      <Select v-model="urlDay">
        <SelectTrigger size="sm">
          <SelectValue placeholder="select Day" />
        </SelectTrigger>
        <SelectContent align="center">
          <SelectItem
            v-for="problem in allProblems"
            :key="problem.day"
            :value="problem.url"
          >
            {{ problem.day }}
          </SelectItem>
        </SelectContent>
      </Select>
    </div>

    <Suspense>
      <template #default>
        <RouterView />
      </template>
      <template #fallback>
        <SkeletonCard />
      </template>
    </Suspense>
  </div>
</template>
