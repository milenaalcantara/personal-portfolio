
<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'

import SocialLinks from '@/components/ui/SocialLinks.vue'
import { contactContent } from '@/data/contact'
import { socialLinks } from '@/data/socialLinks'

const emailLink = socialLinks.find(
  (social) => social.id === 'email',
)
</script>

<template>
  <div class="relative z-10 flex min-w-0 flex-col items-start gap-6">
    <div class="flex flex-col gap-4">
      <p
        class="text-sm font-semibold uppercase tracking-widest text-contact-foreground"
      >
        {{ contactContent.eyebrow }}
      </p>

      <h2
        id="contact-title"
        class="font-heading text-3xl font-bold leading-tight text-contact-foreground sm:text-4xl lg:text-5xl"
      >
        {{ contactContent.title }}
      </h2>

      <p
        class="max-w-xl text-base leading-relaxed text-contact-foreground sm:text-lg"
      >
        {{ contactContent.description }}
      </p>
    </div>

    <a
      v-if="emailLink"
      :href="emailLink.url"
      class="contact-action"
      aria-label="Entre em contato por e-mail"
    >
      {{ contactContent.actionLabel }}

      <FontAwesomeIcon
        :icon="faArrowUpRightFromSquare"
        aria-hidden="true"
      />
    </a>

    <SocialLinks variant="inverse" />
  </div>
</template>

<style scoped>
@reference "@/assets/main.css";

.contact-action {
  @apply inline-flex min-h-12 max-w-full items-center justify-center gap-3 rounded-full
    bg-contact-action-background px-6 py-3
    text-sm font-semibold text-contact-action-foreground
    transition-colors duration-150
    hover:bg-secondary hover:text-on-secondary
    focus-visible:outline-2 focus-visible:outline-offset-4
    focus-visible:outline-contact-foreground
    motion-reduce:transition-none;
}
</style>
