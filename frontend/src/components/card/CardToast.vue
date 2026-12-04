<template>
  <cdx-toast
    v-if="toast"
    :key="toast.id"
    class="card-toast"
    standalone
    type="notice"
    prevent-user-dismiss
    :auto-dismiss="TOAST_DURATION"
    :action-button-label="$i18n('card-undo')"
    @action-button-click="undo"
    @auto-dismissed="dismissToast(toast.id)"
  >
    {{ toast.text }}
  </cdx-toast>
</template>

<script setup>
import { inject } from 'vue';
import { CdxToast } from '@wikimedia/codex';

const { TOAST_DURATION, toast, undo, dismissToast } = inject('cardView');
</script>

<style>
.cdx-toast.card-toast {
  width: min(448px, calc(100% - 32px));
  max-width: 448px;
}
</style>