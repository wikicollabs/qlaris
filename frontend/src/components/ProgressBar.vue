<template>
  <cdx-icon
    v-if="motionReduced"
    class="progress-bar-static"
    :icon="cdxIconHourglass"
    role="img"
  />
  <cdx-progress-bar v-else />
</template>

<script setup>
import { CdxIcon, CdxProgressBar } from '@wikimedia/codex';
import { cdxIconHourglass } from '../assets/icons';
import { motionReduced } from '../composables/UseAnimation';
</script>

<style scoped>
.progress-bar-static {
  flex-shrink: 0;
  color: var(--background-color-progressive);
}
</style>
