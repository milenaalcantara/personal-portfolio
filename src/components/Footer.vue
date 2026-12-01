<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer
    class="w-full px-[16px] py-[40px] xl:py-[92px] xl:px-[100px] bg-black text-white flex justify-center items-center"
  >
    <span class="w-[100%] border-t text-center py-10">
      &copy; {{ currentYear }}. Feito por Milena Alcântara
    </span>
  </footer>
</template>