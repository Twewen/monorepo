<script setup>
import { ref, computed } from 'vue'

const n = ref(0)

function notationS(k) {
  return k === 0 ? '0' : 'S'.repeat(k) + '0'
}

const notationN = computed(() => notationS(n.value))
const notationSn = computed(() => notationS(n.value + 1))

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
    <div class="text-3xl font-mono leading-relaxed text-center">
      <div>n = {{ notationN }}</div>
      <div>Sn = {{ notationSn }}</div>
    </div>
  </div>
</template>
