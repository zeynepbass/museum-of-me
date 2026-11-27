const BACK_VOWELS = 'aıou'
const FRONT_VOWELS = 'eiöü'
const VOWELS = BACK_VOWELS + FRONT_VOWELS

function lastVowel(word: string): string {
  const lower = word.toLocaleLowerCase('tr-TR')
  for (let index = lower.length - 1; index >= 0; index -= 1) {
    const char = lower.charAt(index)
    if (VOWELS.includes(char)) return char
  }
  return 'e'
}

function endsWithVowel(word: string): boolean {
  return VOWELS.includes(word.toLocaleLowerCase('tr-TR').slice(-1))
}

const GENITIVE_VOWEL: Record<string, string> = { a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' }

export function withGenitive(name: string): string {
  const vowel = GENITIVE_VOWEL[lastVowel(name)] ?? 'i'
  return `${name}'${endsWithVowel(name) ? 'n' : ''}${vowel}n`
}

export function withDative(name: string): string {
  const vowel = BACK_VOWELS.includes(lastVowel(name)) ? 'a' : 'e'
  return `${name}'${endsWithVowel(name) ? 'y' : ''}${vowel}`
}

export function firstName(fullName: string): string {
  return fullName.trim().split(/\s+/)[0] ?? fullName
}
