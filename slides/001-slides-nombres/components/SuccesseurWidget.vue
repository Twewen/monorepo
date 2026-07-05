<script setup>
import { ref, computed } from 'vue'

const n = ref(1)

const gauche = computed(() => '🍎'.repeat(n.value))
const droite = computed(() => '🍏' + '🍎'.repeat(n.value))

function decrementer() {
  if (n.value > 0) n.value--
}

function incrementer() {
  n.value++
}
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-4">
      <button
        class="px-4 py-1 text-xl rounded border border-gray-400 bg-gray-200 text-black hover:bg-gray-300 dark:border-gray-500 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600 disabled:opacity-30 disabled:cursor-not-allowed"
        :disabled="n === 0"
        @click="decrementer"
      >-</button>
      <div class="text-2xl font-bold w-10 text-center">{{ n }}</div>
      <button
        class="px-4 py-1 text-xl rounded border border-gray-400 bg-gray-200 text-black hover:bg-gray-300 dark:border-gray-500 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
        @click="incrementer"
      >+</button>
    </div>
    <div class="text-4xl leading-relaxed min-h-16 max-w-2xl text-center">
      {{ gauche }} -> {{ droite }}
    </div>
  </div>
</template>
