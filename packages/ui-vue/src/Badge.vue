<script setup lang="ts">
defineProps<{ label: string }>();
</script>

<template>
  <lit-badge :label="label" />
</template>
