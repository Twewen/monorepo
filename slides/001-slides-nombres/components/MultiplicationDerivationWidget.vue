<script setup>
import { ref, computed, watch } from 'vue'
import { notation, additionSteps, neutralCls, leftCls, rightCls } from './peano.js'

const a = ref(2)
const b = ref(2)
const step = ref(0)

// Déroule Sn × x -> (n × x) + x, n fois, jusqu'à 0 × x -> 0, puis exécute
// réellement la somme de a occurrences de x obtenue, une addition à la fois.
function buildSteps(a, b) {
  const xb = notation(b)
  const result = []

  for (let i = 0; i <= a; i++) {
    const remaining = a - i
    const tokens = [
      { text: '('.repeat(i), cls: neutralCls },
      { text: notation(remaining), cls: leftCls },
      { text: ' × ', cls: neutralCls },
      { text: xb, cls: rightCls },
    ]
    for (let k = 0; k < i; k++) {
      tokens.push({ text: ') + ', cls: neutralCls })
      tokens.push({ text: xb, cls: rightCls })
    }
    result.push({
      section: 'multiplication',
      label: i === 0 ? 'État initial' : 'Règle 2 : Sn × x → (n × x) + x',
      tokens,
    })
  }

  {
    const tokens = [
      { text: '('.repeat(a), cls: neutralCls },
      { text: '0', cls: neutralCls },
    ]
    for (let k = 0; k < a; k++) {
      tokens.push({ text: ') + ', cls: neutralCls })
      tokens.push({ text: xb, cls: rightCls })
    }
    result.push({ section: 'multiplication', label: 'Règle 1 : 0 × x → 0', tokens })
  }

  // On résout ensuite la chaîne d'additions obtenue, une à la fois, sans
  // jamais faire disparaitre les termes encore en attente. Chaque addition
  // en attente reste entourée de parenthèses, SAUF quand son résultat est
  // déjà un nombre à plat : dans ce cas les parenthèses qui l'entourent ne
  // contiennent plus qu'un seul terme (redondantes) et sont simplifiées
  // dans la même étape que la règle qui vient de produire ce résultat.
  function wrapPending(coreTokens, times) {
    let tokens = coreTokens
    for (let i = 0; i < times; i++) {
      if (tokens.length === 1) {
        tokens = [...tokens, { text: ' + ', cls: neutralCls }, { text: xb, cls: rightCls }]
      } else {
        tokens = [
          { text: '(', cls: neutralCls },
          ...tokens,
          { text: ') + ', cls: neutralCls },
          { text: xb, cls: rightCls },
        ]
      }
    }
    return tokens
  }

  let partiel = 0
  for (let fold = 1; fold <= a; fold++) {
    const remaining = a - fold
    additionSteps(partiel, b).forEach((s, idx) => {
      const label = fold === 1 && idx === 0 ? 'Simplification des parenthèses : (0) = 0' : s.label
      result.push({
        section: 'addition',
        foldIndex: fold,
        foldTotal: a,
        label,
        tokens: wrapPending(s.tokens, remaining),
      })
    })
    partiel += b
  }

  return result
}

const steps = computed(() => buildSteps(a.value, b.value))

watch([a, b], () => { step.value = 0 })

const stepIndex = computed(() => Math.min(step.value, steps.value.length - 1))
const current = computed(() => steps.value[stepIndex.value])
const previous = computed(() => stepIndex.value > 0 ? steps.value[stepIndex.value - 1] : null)

const contexte = computed(() => {
  if (current.value.section === 'multiplication') return "Déroulé de la récursion sur la multiplication"
  return `Addition n°${current.value.foldIndex} / ${current.value.foldTotal} de la somme x + x + ... + x`
})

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

    <div class="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">{{ contexte }}</div>

    <div class="text-2xl font-mono min-h-16 flex items-center justify-center max-w-4xl text-center flex-wrap gap-3">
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
