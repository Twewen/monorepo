export function notation(k) {
  return k === 0 ? '0' : 'S'.repeat(k) + '0'
}

export const neutralCls = 'text-gray-400 dark:text-gray-500'
export const leftCls = 'text-orange-500 dark:text-orange-400 font-bold'
export const rightCls = 'text-blue-500 dark:text-blue-400 font-bold'
export const resultCls = 'text-green-600 dark:text-green-400 font-bold'

// Trace pas-à-pas de la dérivation de `a + b` par les règles :
//   1. 0 + x -> x
//   2. Sn + x -> S(n + x)
export function additionSteps(a, b) {
  const result = []

  result.push({
    label: 'État initial',
    tokens: [
      { text: notation(a), cls: leftCls },
      { text: ' + ', cls: neutralCls },
      { text: notation(b), cls: rightCls },
    ],
  })

  for (let i = 1; i <= a; i++) {
    const remaining = a - i
    result.push({
      label: 'Règle 2 : Sn + x → S(n + x)',
      tokens: [
        { text: 'S('.repeat(i), cls: neutralCls },
        { text: notation(remaining), cls: leftCls },
        { text: ' + ', cls: neutralCls },
        { text: notation(b), cls: rightCls },
        { text: ')'.repeat(i), cls: neutralCls },
      ],
    })
  }

  result.push({
    label: 'Règle 1 : 0 + x → x',
    tokens: [
      { text: 'S('.repeat(a), cls: neutralCls },
      { text: notation(b), cls: rightCls },
      { text: ')'.repeat(a), cls: neutralCls },
    ],
  })

  if (a > 0) {
    result.push({
      label: 'Simplification de notation : S(S(...x)) = SS...x',
      tokens: [
        { text: notation(a + b), cls: resultCls },
      ],
    })
  }

  return result
}
