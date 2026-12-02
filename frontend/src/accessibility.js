import { ref, watchEffect } from 'vue';
import { readStorage, writeStorage } from '../utils/storage';

const STORAGE_KEY = 'accessibility';

export const ACCESSIBILITY_OPTIONS = [
  'reduce-motion',
  'underline-links',
  'bold-text',
  'alternative-font',
];

const parse = (raw) => {
  try {
    return JSON.parse(raw) ?? {};
  } catch {
    return {};
  }
};

const detectAccessibility = () => {
  const stored = parse(readStorage(STORAGE_KEY));
  return Object.fromEntries(
    ACCESSIBILITY_OPTIONS.map((option) => [option, stored[option] === true])
  );
};

export const accessibility = ref(detectAccessibility());

watchEffect(
  () => {
    const root = document.documentElement;

    for (const option of ACCESSIBILITY_OPTIONS) {
      root.toggleAttribute(`data-${option}`, accessibility.value[option]);
    }
  },
  { flush: 'sync' }
);

export const setAccessibility = (values) => {
  accessibility.value = { ...values };
  writeStorage(STORAGE_KEY, JSON.stringify(accessibility.value));
};