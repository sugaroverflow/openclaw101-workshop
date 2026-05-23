<script setup lang="ts">
defineProps<{
  href: string
  name: string
}>()
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="tool-link"
  >
    <span class="tool-link-icon">
      <slot />
    </span>
    <span class="tool-link-name">{{ name }}</span>
  </a>
</template>
