import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

const STORAGE_KEY = 'theme'

const readStoredTheme = () => {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null // navegação privada / storage bloqueado
  }
}

const saveTheme = (theme) => {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    /* sem problema: o tema só não será lembrado */
  }
}

export const useThemeStore = defineStore('theme', () => {
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  const stored = readStoredTheme()

  // 1ª visita: segue o tema do sistema. Depois que a pessoa escolhe, vale a escolha dela.
  const isDark = ref(stored ? stored === 'dark' : media.matches)
  let hasUserChoice = Boolean(stored)

  const toggleTheme = () => {
    hasUserChoice = true
    isDark.value = !isDark.value
    saveTheme(isDark.value ? 'dark' : 'light')
  }

  watch(
    isDark,
    (val) => {
      document.documentElement.setAttribute('data-theme', val ? 'dark' : 'light')
    },
    { immediate: true }
  )

  // Se a pessoa nunca escolheu, acompanha mudanças do sistema (ex.: modo noturno automático)
  media.addEventListener?.('change', (e) => {
    if (!hasUserChoice) isDark.value = e.matches
  })

  return { isDark, toggleTheme }
})
