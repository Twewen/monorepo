<script setup>
import { ref, computed, watch } from 'vue'
import { notation } from './peano.js'

const a = ref(2)
const b = ref(2)
const step = ref(1)

// Arbre d'appels : chaque noeud "mult" (n × x) qui n'est pas un cas de base
// déclenche, une fois son appel récursif résolu, un sous-arbre "add" pour
// calculer (résultat récursif) + x.
function buildAddTree(n, x) {
  if (n === 0) return { type: 'add', n, x, value: x, base: true, child: null }
  return { type: 'add', n, x, value: n + x, base: false, child: buildAddTree(n - 1, x) }
}

function buildMultTree(n, x) {
  if (n === 0) return { type: 'mult', n, x, value: 0, base: true, child: null, addChild: null }
  const child = buildMultTree(n - 1, x)
  const addChild = buildAddTree(child.value, x)
  return { type: 'mult', n, x, value: addChild.value, base: false, child, addChild }
}

// Ordre d'exécution réel : push du noeud, puis (récursivement) push/resolve
// de son appel enfant, puis (pour un mult non base) push/resolve de
// l'addition qui combine le résultat de l'enfant avec x, puis resolve du noeud.
function collectEvents(node, depth, events) {
  events.push({ type: 'push', node, depth })
  if (node.base) {
    events.push({ type: 'resolve', node, depth })
    return
  }
  collectEvents(node.child, depth + 1, events)
  if (node.type === 'mult') {
    collectEvents(node.addChild, depth + 1, events)
  }
  events.push({ type: 'resolve', node, depth })
}

const events = computed(() => {
  const list = []
  collectEvents(buildMultTree(a.value, b.value), 0, list)
  return list
})

watch([a, b], () => { step.value = Math.min(1, events.value.length) })

const stepIndex = computed(() => Math.min(step.value, events.value.length))

const visibleNodes = computed(() => {
  const status = new Map()
  const order = []
  for (const ev of events.value.slice(0, stepIndex.value)) {
    if (ev.type === 'push') {
      status.set(ev.node, { depth: ev.depth, resolved: false })
      order.push(ev.node)
    } else {
      status.get(ev.node).resolved = true
    }
  }
  return order.map(node => ({ node, ...status.get(node) }))
})

function precedent() {
  if (step.value > 0) step.value--
}

function suivant() {
  if (step.value < events.value.length) step.value++
}

function decrementerA() { if (a.value > 0) a.value-- }
function incrementerA() { a.value++ }
function decrementerB() { if (b.value > 0) b.value-- }
function incrementerB() { b.value++ }

const btnCls = 'px-3 py-1 text-lg rounded border border-gray-400 bg-gray-200 text-black hover:bg-gray-300 dark:border-gray-500 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600 disabled:opacity-30 disabled:cursor-not-allowed'

function borderCls(entry) {
  if (entry.resolved) return 'border-green-500'
  if (entry.node.base) return 'border-orange-400'
  return 'border-gray-400 dark:border-gray-600'
}

function badgeCls(type) {
  return type === 'mult'
    ? 'text-purple-600 dark:text-purple-400'
    : 'text-teal-600 dark:text-teal-400'
}

function statusText(entry) {
  const { node, resolved } = entry
  if (node.base) {
    return node.type === 'mult' ? '— cas de base (0 × x → 0)' : '— cas de base (0 + x → x)'
  }
  if (!resolved) {
    return node.type === 'mult'
      ? "— attend le résultat de l'appel récursif, puis calculera + x"
      : "— attend le résultat de l'appel récursif"
  }
  return node.type === 'mult'
    ? '— résolu : (résultat récursif) + x'
    : '— résolu : S(résultat de l\'appel récursif)'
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

    <div class="flex flex-col items-start font-mono text-sm w-full max-w-3xl max-h-96 overflow-y-auto">
      <div
        v-for="entry in visibleNodes"
        :key="`${entry.node.type}-${entry.depth}-${entry.node.n}`"
        class="border-l-2 pl-3 py-1"
        :style="{ marginLeft: entry.depth * 20 + 'px' }"
        :class="borderCls(entry)"
      >
        <span :class="badgeCls(entry.node.type)" class="font-bold">[{{ entry.node.type === 'mult' ? '×' : '+' }}]</span>
        <span class="ml-1">{{ entry.node.type === 'mult' ? 'multiplication' : 'addition' }}({{ notation(entry.node.n) }}, {{ notation(entry.node.x) }})</span>
        <span class="ml-2 text-gray-400 dark:text-gray-500">{{ statusText(entry) }}</span>
        <span v-if="entry.resolved" class="ml-2 text-green-600 dark:text-green-400 font-bold">= {{ notation(entry.node.value) }}</span>
      </div>
    </div>

    <div class="flex items-center gap-4">
      <button :class="btnCls" :disabled="stepIndex === 0" @click="precedent">◀ précédent</button>
      <div class="text-sm">Étape {{ stepIndex }} / {{ events.length }}</div>
      <button :class="btnCls" :disabled="stepIndex === events.length" @click="suivant">suivant ▶</button>
    </div>
  </div>
</template>
