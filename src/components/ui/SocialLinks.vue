<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { socialLinks } from '@/data/socialLinks'

type SocialLinksVariant =
  | 'default'
  | 'inverse'
  | 'minimal'

withDefaults(
  defineProps<{
    variant?: SocialLinksVariant
  }>(),
  {
    variant: 'default',
  },
)
</script>

<template>
  <ul
    aria-label="Redes profissionais e contato"
    class="flex flex-wrap items-center gap-3"
  >
    <li
      v-for="social in socialLinks"
      :key="social.id"
    >
      <a
        :href="social.url"
        :target="social.external ? '_blank' : undefined"
        :rel="social.external ? 'noopener noreferrer' : undefined"
        :aria-label="
          social.external
            ? `${social.name} (nova aba)`
            : 'Enviar e-mail'
        "
        class="social-link"
        :class="`social-link--${variant}`"
      >
        <FontAwesomeIcon
          :icon="social.icon"
          aria-hidden="true"
        />
      </a>
    </li>
  </ul>
</template>

<style scoped>
@reference "@/assets/main.css";

.social-link {
  @apply inline-flex size-11 shrink-0
    items-center justify-center
    rounded-lg text-xl
    transition-colors duration-150
    focus-visible:outline-2
    focus-visible:outline-offset-4
    motion-reduce:transition-none;
}

.social-link--default {
  @apply bg-surface text-foreground
    hover:bg-secondary hover:text-on-secondary
    focus-visible:outline-primary;
}

.social-link--inverse {
  @apply bg-white/15 text-white hover:bg-white hover:text-[var(--palette-violet-deep)] focus-visible:outline-white;
}

.social-link--minimal {
  @apply bg-transparent text-link
    hover:bg-primary/10
    focus-visible:outline-primary;
}
</style>
