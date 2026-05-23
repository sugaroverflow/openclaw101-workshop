<script setup lang="ts">
defineProps<{
  name: string
  site: string
  docs?: string
  tagline: string
  note?: string
}>()
</script>

<template>
  <div class="tool-slide">
    <div class="tool-slide-header">
      <div class="tool-slide-logo">
        <slot name="logo" />
      </div>
      <div class="tool-slide-intro">
        <h2>{{ name }}</h2>
        <p class="tool-slide-tagline">{{ tagline }}</p>
        <div class="tool-slide-links">
          <a :href="site" target="_blank" rel="noopener noreferrer">Website ↗</a>
          <a v-if="docs" :href="docs" target="_blank" rel="noopener noreferrer">Docs ↗</a>
        </div>
      </div>
    </div>
    <div class="tool-slide-body">
      <slot />
    </div>
    <p v-if="note" class="tool-slide-note">{{ note }}</p>
  </div>
</template>
