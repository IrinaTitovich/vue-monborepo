<script setup lang="ts">
defineProps<{ label: string }>();
</script>

<template>
  <lit-button :label="label" />
</template>
