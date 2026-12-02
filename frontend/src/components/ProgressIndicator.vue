<template>
  <span
    v-if="motionReduced"
    class="progress-indicator-static"
    role="status"
  >
    <cdx-icon
      class="progress-indicator-static__icon"
      :icon="cdxIconHourglass"
    />
    <span :class="showLabel ? 'progress-indicator-static__label' : 'progress-indicator-static__hidden'">
      <slot />
    </span>
  </span>
  <cdx-progress-indicator
    v-else
    :show-label="showLabel"
  >
    <slot />
  </cdx-progress-indicator>
</template>

<script setup>
import { CdxIcon, CdxProgressIndicator } from '@wikimedia/codex';
import { cdxIconHourglass } from '../assets/icons';
import { motionReduced } from '../composables/UseAnimation';

defineProps({
  showLabel: {
    type: Boolean,
    default: false,
  },
});
</script>

<style scoped>
.progress-indicator-static {
  display: flex;
  align-items: center;
  gap: var(--spacing-50);
  color: var(--progress-color, var(--color-subtle));
}

.progress-indicator-static__icon {
  flex-shrink: 0;
  color: var(--progress-icon-color, var(--background-color-progressive));
}

.progress-indicator-static__label {
  font-size: var(--font-size-medium);
  line-height: var(--line-height-small);
}

.progress-indicator-static__hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
