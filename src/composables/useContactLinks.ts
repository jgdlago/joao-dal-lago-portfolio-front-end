import { computed } from 'vue'

import { contactChannels } from '@/data/contact'

export function useContactLinks() {
  const availableChannels = computed(() =>
    contactChannels.filter((channel) => !channel.isPlaceholder),
  )
  const allChannels = computed(() => contactChannels)

  return {
    allChannels,
    availableChannels,
  }
}
