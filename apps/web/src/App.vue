<script setup lang="ts">
import { Button } from "@repo/ui-vue";
import { Input } from "@repo/ui-vue";
import { Badge } from "@repo/ui-vue";

import { format } from "@repo/utils";

const title = format("");
</script>

<template>
  <h1>{{ title }}</h1>
  <Button label="Click me" />
  <Input label="Label" />
  <Badge label="Badge" />
</template>
