<script setup>
import { ref, computed, watch } from 'vue'
import { additionSteps } from './peano.js'

const a = ref(2)
const b = ref(3)
const step = ref(0)

const steps = computed(() => additionSteps(a.value, b.value))

watch([a, b], () => { step.value = 0 })

const stepIndex = computed(() => Math.min(step.value, steps.value.length - 1))
const current = computed(() => steps.value[stepIndex.value])
const previous = computed(() => stepIndex.value > 0 ? steps.value[stepIndex.value - 1] : null)

function precedent() {
  if (step.value > 0) step.value--
}

function suivant() {
  if (step.value < steps.value.length - 1) step.value++
}

function decrementerA() { if (a.value > 0) a.value-- }
function incrementerA() { a.value++ }
function decrementerB() { if (b.value > 0) b.value-- }
function incrementerB() { b.value++ }

const btnCls = 'px-3 py-1 text-lg rounded border border-gray-400 bg-gray-200 text-black hover:bg-gray-300 dark:border-gray-500 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600 disabled:opacity-30 disabled:cursor-not-allowed'
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-8">
      <div class="flex items-center gap-2">
        <span>a =</span>
        <button :class="btnCls" :disabled="a === 0" @click="decrementerA">-</button>
        <div class="text-xl font-bold w-8 text-center">{{ a }}</div>
        <button :class="btnCls" @click="incrementerA">+</button>
      </div>
      <div class="flex items-center gap-2">
        <span>b =</span>
        <button :class="btnCls" :disabled="b === 0" @click="decrementerB">-</button>
        <div class="text-xl font-bold w-8 text-center">{{ b }}</div>
        <button :class="btnCls" @click="incrementerB">+</button>
      </div>
    </div>

    <div class="text-3xl font-mono min-h-16 flex items-center justify-center max-w-4xl text-center flex-wrap gap-3">
      <template v-if="previous">
        <span v-for="(tok, i) in previous.tokens" :key="`prev-${i}`" :class="tok.cls">{{ tok.text }}</span>
        <span class="text-gray-400 dark:text-gray-500">→</span>
      </template>
      <span v-for="(tok, i) in current.tokens" :key="`cur-${i}`" :class="tok.cls">{{ tok.text }}</span>
    </div>

    <div class="text-sm italic text-gray-500 dark:text-gray-400 min-h-6">{{ current.label }}</div>

    <div class="flex items-center gap-4">
      <button :class="btnCls" :disabled="stepIndex === 0" @click="precedent">◀ précédent</button>
      <div class="text-sm">Étape {{ stepIndex + 1 }} / {{ steps.length }}</div>
      <button :class="btnCls" :disabled="stepIndex === steps.length - 1" @click="suivant">suivant ▶</button>
    </div>
  </div>
</template>
