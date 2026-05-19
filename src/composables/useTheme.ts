import { computed, watch } from 'vue'
import { ref } from 'vue'

type Theme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'portfolio-theme'

function readStoredTheme(): Theme {
  return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light'
}

const storedTheme = ref<Theme>(readStoredTheme())

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

applyTheme(storedTheme.value)

watch(storedTheme, (theme) => {
  applyTheme(theme)
  window.localStorage.setItem(THEME_STORAGE_KEY, theme)
})

export function useTheme() {
  const theme = computed(() => storedTheme.value)
  const isDark = computed(() => theme.value === 'dark')

  function toggleTheme() {
    storedTheme.value = storedTheme.value === 'dark' ? 'light' : 'dark'
  }

  return {
    isDark,
    theme,
    toggleTheme,
  }
}
