<script setup>
import { ref, computed, watch } from 'vue'
import { notation } from './peano.js'

const a = ref(2)
const b = ref(3)
const step = ref(0)

const totalSteps = computed(() => 2 * a.value)

watch([a, b], () => { step.value = 0 })

const frames = computed(() => {
  const va = a.value
  const vb = b.value
  const s = Math.min(step.value, totalSteps.value)
  const pushed = Math.min(s, va)
  const resolvedCount = Math.max(0, s - va)

  const result = []
  for (let depth = 0; depth <= pushed; depth++) {
    const left = va - depth
    const isBase = depth === va

    if (isBase && pushed === va) {
      result.push({ depth, left, status: 'base', value: notation(left + vb) })
      continue
    }

    const resolvedHere = pushed === va && depth >= va - resolvedCount
    if (resolvedHere) {
      result.push({ depth, left, status: 'resolu', value: notation(left + vb) })
    } else {
      result.push({ depth, left, status: depth === pushed ? 'en_cours' : 'en_attente', value: null })
    }
  }
  return result
})

function precedent() {
  if (step.value > 0) step.value--
}

function suivant() {
  if (step.value < totalSteps.value) step.value++
}

function decrementerA() { if (a.value > 0) a.value-- }
function incrementerA() { a.value++ }
function decrementerB() { if (b.value > 0) b.value-- }
function incrementerB() { b.value++ }

const btnCls = 'px-3 py-1 text-lg rounded border border-gray-400 bg-gray-200 text-black hover:bg-gray-300 dark:border-gray-500 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600 disabled:opacity-30 disabled:cursor-not-allowed'

function frameBorderCls(status) {
  if (status === 'en_cours') return 'border-orange-400'
  if (status === 'en_attente') return 'border-gray-400 dark:border-gray-600'
  return 'border-green-500'
}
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

    <div class="flex flex-col items-start font-mono text-base w-full max-w-2xl">
      <div
        v-for="frame in frames"
        :key="frame.depth"
        class="border-l-2 pl-3 py-1"
        :style="{ marginLeft: frame.depth * 24 + 'px' }"
        :class="frameBorderCls(frame.status)"
      >
        <span>addition({{ notation(frame.left) }}, {{ notation(b) }})</span>
        <span v-if="frame.status === 'base'" class="ml-2 text-orange-500 dark:text-orange-400">— cas de base (0 + x → x)</span>
        <span v-else-if="frame.status === 'en_attente'" class="ml-2 text-gray-400 dark:text-gray-500">— attend le résultat de l'appel récursif</span>
        <span v-else-if="frame.status === 'en_cours'" class="ml-2 text-orange-500 dark:text-orange-400">— appelle addition({{ notation(frame.left - 1) }}, {{ notation(b) }})</span>
        <span v-else-if="frame.status === 'resolu'" class="ml-2 text-gray-400 dark:text-gray-500">— résolu : S(résultat de l'appel récursif)</span>
        <span v-if="frame.value !== null" class="ml-2 text-green-600 dark:text-green-400 font-bold">= {{ frame.value }}</span>
      </div>
    </div>

    <div class="flex items-center gap-4">
      <button :class="btnCls" :disabled="step === 0" @click="precedent">◀ précédent</button>
      <div class="text-sm">Étape {{ step }} / {{ totalSteps }}</div>
      <button :class="btnCls" :disabled="step === totalSteps" @click="suivant">suivant ▶</button>
    </div>
  </div>
</template>
