<script setup lang="ts">
import type { IconDefinition } from '@fortawesome/fontawesome-common-types'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

defineProps<{
  icon: IconDefinition
  name: string
}>()
</script>

<template>
  <div
    class="flex aspect-square w-full min-w-0 max-w-[186px]
           flex-col items-center justify-center
           gap-4 rounded border-2 border-white
           bg-black p-3 text-white
           transition-colors duration-300
           hover:bg-white hover:text-black
           sm:gap-8 motion-reduce:transition-none"
  >
    <FontAwesomeIcon
      :icon="icon"
      aria-hidden="true"
      class="text-[40px] sm:text-[56px]"
    />

    <span
      class="w-full text-center text-sm font-bold
             leading-6 tracking-[-0.4px] capitalize
             wrap-break-word"
    >
      {{ name }}
    </span>
  </div>
</template>
