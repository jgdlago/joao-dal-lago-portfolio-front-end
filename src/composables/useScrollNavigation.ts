import { useRouter } from 'vue-router'

export function useScrollNavigation() {
  const router = useRouter()

  function navigateTo(hash: string) {
    void router.push({ name: 'home', hash })
  }

  return {
    navigateTo,
  }
}
