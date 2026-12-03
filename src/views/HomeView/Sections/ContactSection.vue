<script setup lang="ts">
import ContactContent from './Contact/ContactContent.vue'
import ContactDecoration from './Contact/ContactDecoration.vue'
</script>

<template>
  <section
    id="contact"
    aria-labelledby="contact-title"
    class="w-full scroll-mt-24 bg-background"
  >
    <div
      class="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-12 lg:py-12"
    >
      <div
        class="contact-banner relative isolate overflow-hidden rounded-lg bg-contact-background bg-linear-to-br from-contact-background to-contact-background-end"
      >
        <div
          class="grid min-w-0 grid-cols-1 items-center gap-4 p-6 sm:p-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-8 lg:px-12 lg:py-8"
        >
          <ContactContent />

          <ContactDecoration />
        </div>
      </div>
    </div>
  </section>
</template>
