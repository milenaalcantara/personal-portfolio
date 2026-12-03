<script setup lang="ts">
import ribbonImage from '@/assets/brand/contact-ma-ribbon.webp'
</script>

<template>
  <div
    aria-hidden="true"
    class="pointer-events-none relative flex min-w-0 items-center justify-center select-none"
  >
    <img
      :src="ribbonImage"
      alt=""
      width="960"
      height="541"
      loading="lazy"
      decoding="async"
      draggable="false"
      class="h-auto w-full max-w-[240px] object-contain sm:max-w-[300px] md:max-w-[360px] lg:max-w-[480px]"
    />
  </div>
</template>
