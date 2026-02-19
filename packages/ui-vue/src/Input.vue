<script setup lang="ts">
defineProps<{ label: string }>();
</script>

<template>
  <lit-input :label="label" />
</template>
