<template>
  <img
    :src="logoImage"
    :style="{ height: height + 'px' }"
    alt="Klasma zkEVM Logo"
  />
</template>

<script setup lang="ts">
const { height = 30, light = false } = defineProps<{ height?: number, light?: boolean }>();
const logoImage: string = light ? '/klasma-zkevm-logo-light.png' : '/klasma-zkevm-logo.png';
</script>

<style scoped>
img {
  object-fit: contain;
}
</style>
